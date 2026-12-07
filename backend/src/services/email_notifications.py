import email.utils
import json
import logging
import re
import urllib.error
import urllib.request
from flask import current_app, has_request_context, render_template, request
from flask_mail import Message
from backend.src.extensions import db, mail
from backend.src.models.models import User
from backend.src.models.notification import Notification

logger = logging.getLogger(__name__)


def resolve_app_url(path: str) -> str:
    """Build an external URL from APP_BASE_URL, the active request host, or localhost fallback."""
    clean_path = '/' + path.lstrip('/')
    base_url = (current_app.config.get('APP_BASE_URL') or '').strip().rstrip('/')
    if base_url:
        return f"{base_url}{clean_path}"
    if has_request_context():
        root = request.url_root.rstrip('/')
        if root.startswith('http://') and 'pythonanywhere.com' in root:
            root = 'https://' + root[len('http://'):]
        return f"{root}{clean_path}"
    return f"http://127.0.0.1:5000{clean_path}"


def _extract_email_address(raw_value) -> str:
    """Extract a clean email address from a header string, tuple, or malformed sender."""
    if isinstance(raw_value, (tuple, list)) and len(raw_value) >= 2:
        raw_value = raw_value[1]
    text = str(raw_value or '').strip()
    if not text:
        return ''
    _, parsed_addr = email.utils.parseaddr(text)
    if '@' in parsed_addr and ' ' not in parsed_addr:
        return parsed_addr
    match = re.search(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', text)
    return match.group(0) if match else ''


def resolve_sender(app):
    """Return a valid (display_name, email_address) tuple or None if unconfigured."""
    cfg = app.config
    for raw in (cfg.get('MAIL_DEFAULT_SENDER'), cfg.get('MAIL_USERNAME')):
        addr = _extract_email_address(raw)
        if addr:
            name, _ = email.utils.parseaddr(str(raw or ''))
            return (name or 'Smart-Elect', addr)
    return None


def has_email_transport_configured(app) -> bool:
    """Return True if an HTTPS email API key or SMTP credentials are configured."""
    cfg = app.config
    if not resolve_sender(app):
        return False
    if cfg.get('BREVO_API_KEY') or cfg.get('RESEND_API_KEY') or cfg.get('SENDGRID_API_KEY'):
        return True
    return bool(cfg.get('MAIL_USERNAME') and cfg.get('MAIL_PASSWORD'))


def _post_json_https(url: str, headers: dict, payload: dict):
    """Send a JSON HTTPS POST request using stdlib urllib (PythonAnywhere free-tier compatible)."""
    req_headers = {'Content-Type': 'application/json', 'Accept': 'application/json'}
    req_headers.update(headers)
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode('utf-8'),
        headers=req_headers,
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status >= 400:
                raise RuntimeError(f"Email API returned HTTP {resp.status}")
    except urllib.error.HTTPError as err:
        detail = err.read().decode('utf-8', errors='replace').strip()
        raise RuntimeError(f"Email API HTTP {err.code}: {detail or err.reason}") from err


def _send_via_https_api(app, msg: Message) -> bool:
    """Dispatch a Flask-Mail Message via Brevo, Resend, or SendGrid HTTPS API if configured."""
    cfg = app.config
    resolved = resolve_sender(app)
    sender_email = _extract_email_address(msg.sender) or (resolved[1] if resolved else '')
    recipients = list(msg.recipients or [])
    if not sender_email or not recipients:
        return False

    if cfg.get('BREVO_API_KEY'):
        payload = {
            'sender': {'email': sender_email, 'name': 'Smart-Elect'},
            'to': [{'email': addr} for addr in recipients],
            'subject': msg.subject,
        }
        if msg.html:
            payload['htmlContent'] = msg.html
        if msg.body:
            payload['textContent'] = msg.body
        _post_json_https(
            'https://api.brevo.com/v3/smtp/email',
            {'api-key': cfg['BREVO_API_KEY']},
            payload,
        )
        return True

    if cfg.get('RESEND_API_KEY'):
        payload = {
            'from': sender_email,
            'to': recipients,
            'subject': msg.subject,
        }
        if msg.html:
            payload['html'] = msg.html
        if msg.body:
            payload['text'] = msg.body
        _post_json_https(
            'https://api.resend.com/emails',
            {'Authorization': f"Bearer {cfg['RESEND_API_KEY']}"},
            payload,
        )
        return True

    if cfg.get('SENDGRID_API_KEY'):
        content = []
        if msg.body:
            content.append({'type': 'text/plain', 'value': msg.body})
        if msg.html:
            content.append({'type': 'text/html', 'value': msg.html})
        payload = {
            'personalizations': [{'to': [{'email': addr} for addr in recipients]}],
            'from': {'email': sender_email, 'name': 'Smart-Elect'},
            'subject': msg.subject,
            'content': content or [{'type': 'text/plain', 'value': ''}],
        }
        _post_json_https(
            'https://api.sendgrid.com/v3/mail/send',
            {'Authorization': f"Bearer {cfg['SENDGRID_API_KEY']}"},
            payload,
        )
        return True

    return False


def send_email_message(app, msg: Message):
    """Send a Message via HTTPS API (if configured), falling back to SMTP when configured."""
    if app.config.get('MAIL_SUPPRESS_SEND') or app.config.get('TESTING'):
        mail.send(msg)
        return
    try:
        if _send_via_https_api(app, msg):
            return
    except Exception as api_err:
        has_smtp = bool(app.config.get('MAIL_USERNAME') and app.config.get('MAIL_PASSWORD'))
        if not has_smtp:
            raise
        logger.warning(f"HTTPS email API failed ({api_err}); falling back to SMTP.")
        try:
            mail.send(msg)
            return
        except Exception as smtp_err:
            raise RuntimeError(f"HTTPS API failed ({api_err}); SMTP fallback failed ({smtp_err})") from smtp_err
    mail.send(msg)


def _dispatch_messages(app, messages) -> dict:
    """Dispatch email messages synchronously so uWSGI/PythonAnywhere workers complete delivery."""
    sent_count = 0
    error_count = 0
    last_error = None
    with app.app_context():
        for msg in messages:
            try:
                send_email_message(app, msg)
                sent_count += 1
            except Exception as e:
                error_count += 1
                last_error = str(e)
                logger.error(f"Failed to send email to {msg.recipients}: {last_error}")
    logger.info(f"Email batch completed: {sent_count} sent successfully, {error_count} failed.")
    return {'sent': sent_count, 'failed': error_count, 'error': last_error}


def notify_new_election(election) -> dict:
    """
    Broadcasts announcement notifications for newly created elections:
    1. Creates in-app Notification records for all registered & verified voters.
    2. Compiles and dispatches personalized HTML notification emails.
    """
    app = current_app._get_current_object()

    resolved_sender = resolve_sender(app)
    sender = resolved_sender or ('Smart-Elect', 'noreply@smart-elect.org')
    login_url = resolve_app_url('/auth/login')
    vote_url = resolve_app_url(f'/election/{election.id}')
    admin_url = resolve_app_url('/admin/')
    announcement_message = (
        f"A new election \"{election.title}\" has been scheduled from "
        f"{election.start_date.strftime('%b %d, %Y %I:%M %p')} to "
        f"{election.end_date.strftime('%b %d, %Y %I:%M %p')}. "
        f"Review the candidates and cast your verified ballot on Smart-Elect."
    )

    messages = []
    suppressed = bool(app.config.get('MAIL_SUPPRESS_SEND') or app.config.get('TESTING'))

    try:
        verified_voters = User.query.filter_by(is_verified=True).all()

        # 1. Create in-app notification records in database
        for user in verified_voters:
            in_app_notif = Notification(
                user_id=user.id,
                title=f"New Election: {election.title}",
                message=announcement_message,
                type="info"
            )
            db.session.add(in_app_notif)

            # 2. Build personalized email message
            try:
                html_body = render_template(
                    'email/new_election.html',
                    user=user,
                    election=election,
                    announcement_message=announcement_message,
                    vote_url=vote_url,
                    login_url=login_url,
                    admin_url=admin_url,
                )
                text_body = (
                    f"Hello {user.first_name or 'Voter'},\n\n"
                    f"{announcement_message}\n\n"
                    f"Vote Now: {vote_url}\n"
                )
                msg = Message(
                    subject=f"New Election Announced: {election.title} | Smart-Elect",
                    recipients=[user.email],
                    sender=sender,
                    body=text_body,
                    html=html_body
                )
                messages.append(msg)
            except Exception as render_err:
                logger.error(f"Error rendering email for user {user.email}: {str(render_err)}")

        db.session.commit()
        logger.info(f"Created in-app notifications for {len(verified_voters)} voters.")

        # 3. Add admin announcement confirmation email when a real sender address is configured
        if resolved_sender:
            try:
                admin_msg = Message(
                    subject=f"[Admin Copy] Election Created: {election.title}",
                    recipients=[resolved_sender[1]],
                    sender=sender,
                    body=(
                        f"Admin Broadcast Confirmation for {election.title}\n\n"
                        f"{announcement_message}\n\n"
                        f"Open Admin Dashboard: {admin_url}\n"
                    ),
                    html=render_template(
                        'email/new_election.html',
                        user=None,
                        election=election,
                        is_admin_copy=True,
                        voter_count=len(verified_voters),
                        announcement_message=announcement_message,
                        vote_url=vote_url,
                        login_url=login_url,
                        admin_url=admin_url,
                    )
                )
                messages.append(admin_msg)
            except Exception as admin_render_err:
                logger.error(f"Error rendering admin email: {str(admin_render_err)}")

        # 4. Dispatch emails synchronously (avoids PythonAnywhere uWSGI thread drops)
        if not messages:
            return {'notified_voters': len(verified_voters), 'sent': 0, 'failed': 0, 'suppressed': suppressed, 'error': None}
        if not suppressed and not has_email_transport_configured(app):
            logger.warning("Email transport is not configured; skipping SMTP/API dispatch.")
            return {
                'notified_voters': len(verified_voters),
                'sent': 0,
                'failed': len(messages),
                'suppressed': False,
                'error': 'Mail credentials or API key not configured.',
            }

        result = _dispatch_messages(app, messages)
        return {
            'notified_voters': len(verified_voters),
            'sent': 0 if suppressed else result['sent'],
            'failed': result['failed'],
            'suppressed': suppressed,
            'error': result['error'],
        }

    except Exception as e:
        logger.error(f"Error orchestrating election notification broadcast: {str(e)}")
        db.session.rollback()
        return {'notified_voters': 0, 'sent': 0, 'failed': 1, 'suppressed': suppressed, 'error': str(e)}
