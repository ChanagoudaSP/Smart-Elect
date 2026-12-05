import json
import logging
import threading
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


def has_email_transport_configured(app) -> bool:
    """Return True if an HTTPS email API key or SMTP credentials are configured."""
    cfg = app.config
    if cfg.get('BREVO_API_KEY') or cfg.get('RESEND_API_KEY') or cfg.get('SENDGRID_API_KEY'):
        return bool(cfg.get('MAIL_DEFAULT_SENDER') or cfg.get('MAIL_USERNAME'))
    return bool((cfg.get('MAIL_DEFAULT_SENDER') or cfg.get('MAIL_USERNAME')) and cfg.get('MAIL_PASSWORD'))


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
    with urllib.request.urlopen(req, timeout=15) as resp:
        if resp.status >= 400:
            raise RuntimeError(f"Email API returned HTTP {resp.status}")


def _send_via_https_api(app, msg: Message) -> bool:
    """Dispatch a Flask-Mail Message via Brevo, Resend, or SendGrid HTTPS API if configured."""
    cfg = app.config
    sender_email = str(msg.sender or cfg.get('MAIL_DEFAULT_SENDER') or cfg.get('MAIL_USERNAME') or '')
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
    """Send a Message via HTTPS API (if configured) or SMTP, respecting MAIL_SUPPRESS_SEND."""
    if app.config.get('MAIL_SUPPRESS_SEND') or app.config.get('TESTING'):
        mail.send(msg)
        return
    if _send_via_https_api(app, msg):
        return
    mail.send(msg)


def _send_async_email_thread(app, messages):
    """Worker function executed in background thread to dispatch emails."""
    with app.app_context():
        sent_count = 0
        error_count = 0
        for msg in messages:
            try:
                send_email_message(app, msg)
                sent_count += 1
            except Exception as e:
                error_count += 1
                logger.error(f"Failed to send email to {msg.recipients}: {str(e)}")
        logger.info(f"Email batch completed: {sent_count} sent successfully, {error_count} failed.")


def notify_new_election(election):
    """
    Broadcasts announcement notifications for newly created elections:
    1. Creates in-app Notification records for all registered & verified voters.
    2. Compiles and dispatches personalized HTML notification emails in the background.
    """
    app = current_app._get_current_object()

    configured_sender = (
        app.config.get('MAIL_DEFAULT_SENDER')
        or app.config.get('MAIL_USERNAME')
    )
    sender = configured_sender or 'noreply@smart-elect.org'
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
        if configured_sender:
            try:
                admin_msg = Message(
                    subject=f"[Admin Copy] Election Created: {election.title}",
                    recipients=[configured_sender],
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

        # 4. Dispatch emails in background thread (asynchronous, non-blocking)
        if messages:
            thread = threading.Thread(
                target=_send_async_email_thread,
                args=(app, messages),
                daemon=True
            )
            thread.start()
            logger.info(f"Dispatched background thread to email {len(messages)} recipients.")

    except Exception as e:
        logger.error(f"Error orchestrating election notification broadcast: {str(e)}")
        db.session.rollback()
