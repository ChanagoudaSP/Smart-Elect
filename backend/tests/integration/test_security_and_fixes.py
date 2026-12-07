import io
import os
from datetime import datetime, timedelta

from backend.src import create_app, db
from backend.src.models.models import AuditLog, Candidate, Election, User, Vote
from backend.src.routes.auth import RESET_TOKEN_SALT, _get_reset_serializer
from backend.src.repositories import db_utils
from backend.src.utils.audit import record_audit, verify_audit_chain
from backend.src.utils.encryption import Encryption
from backend.src.utils.face_recognition import FaceRecognitionSystem
from backend.src.config import Config


class TestConfig(Config):
    TESTING = True
    WTF_CSRF_ENABLED = False
    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = 'test-secret-key'
    SESSION_COOKIE_SECURE = False
    REMEMBER_COOKIE_SECURE = False


def test_config_defaults_to_sqlite_when_env_missing(monkeypatch):
    monkeypatch.delenv('SQLALCHEMY_DATABASE_URI', raising=False)
    import importlib
    import backend.src.config.database as db_cfg_module
    import backend.src.config.environment as env_cfg_module
    import backend.src.config as cfg_module

    importlib.reload(db_cfg_module)
    importlib.reload(env_cfg_module)
    importlib.reload(cfg_module)
    assert cfg_module.Config.SQLALCHEMY_DATABASE_URI.startswith('sqlite:///')


def test_encryption_urlsafe_key_and_non_deterministic_ciphertexts():
    enc = Encryption(key='test-encryption-key-123')
    c1 = enc.encrypt('42')
    c2 = enc.encrypt('42')
    assert c1 != c2
    assert enc.decrypt(c1) == '42'
    assert enc.decrypt(c2) == '42'


def test_election_formatted_status_and_db_utils_helpers():
    app = create_app(TestConfig)
    with app.app_context():
        now = datetime.now()
        upcoming = Election(
            title='Upcoming Poll',
            description='Starts soon',
            start_date=now + timedelta(minutes=30),
            end_date=now + timedelta(hours=3),
            is_active=True,
        )
        ended = Election(
            title='Ended Poll',
            description='Closed',
            start_date=now - timedelta(hours=4),
            end_date=now - timedelta(hours=1),
            is_active=True,
        )
        inactive = Election(
            title='Paused Poll',
            description='Paused',
            start_date=now - timedelta(hours=1),
            end_date=now + timedelta(hours=2),
            is_active=False,
        )
        db.session.add_all([upcoming, ended, inactive])
        db.session.commit()

        assert 'until start' in upcoming.formatted_status
        assert ended.formatted_status == 'Election has ended'
        assert inactive.formatted_status == 'Election is inactive'
        assert len(db_utils.get_upcoming_elections()) == 1
        assert db_utils.get_election_by_id(upcoming.id) is not None

        cand = db_utils.add_candidate(upcoming.id, 'Sam', 'Civic', bio='Bio', photo=None)
        assert cand.id is not None

        voter = db_utils.create_user('hist@example.com', 'Pass1234', 'Hist', 'User', 'HIST1234')
        assert db_utils.verify_user(voter.id) is True
        ok, _ = db_utils.record_vote(voter.id, upcoming.id, cand.id, 'enc')
        assert ok is True
        history = db_utils.get_user_voting_history(voter.id)
        assert len(history) == 1
        assert history[0].candidate_name == 'Sam'


def test_audit_chain_detects_payload_tampering():
    app = create_app(TestConfig)
    with app.app_context():
        e1 = record_audit(action='TEST_ONE', details='Original details', ip_address='127.0.0.1')
        e2 = record_audit(action='TEST_TWO', details='Second details', ip_address='127.0.0.1')
        assert e1 is not None and e2 is not None
        assert verify_audit_chain()['valid'] is True

        # Tamper with stored payload without altering chain hash pointers
        e1.details = 'Tampered details'
        db.session.commit()
        res = verify_audit_chain()
        assert res['valid'] is False
        assert res['broken_id'] == e1.id


def test_csrf_open_redirect_and_password_reset_security():
    class CsrfConfig(TestConfig):
        WTF_CSRF_ENABLED = True

    app_csrf = create_app(CsrfConfig)
    with app_csrf.test_client() as client:
        resp = client.post('/auth/login', data={'email': 'a@b.com', 'password': 'x'})
        assert resp.status_code == 400

    app = create_app(TestConfig)
    with app.app_context():
        user = User(email='sec@example.com', first_name='Sec', last_name='User', national_id='SEC12345', is_verified=True)
        user.set_password('OldPass123')
        db.session.add(user)
        db.session.commit()
        token = _get_reset_serializer().dumps('sec@example.com', salt=RESET_TOKEN_SALT)

    with app.test_client() as client:
        # Open redirect blocked
        login_resp = client.post(
            '/auth/login?next=https://evil.example/phish',
            data={'email': 'sec@example.com', 'password': 'OldPass123'},
            follow_redirects=False,
        )
        assert login_resp.status_code == 302
        assert login_resp.location.endswith('/')

        # Email-only password reset rejected
        bad_reset = client.post(
            '/auth/reset-password?email=sec@example.com',
            data={'password': 'NewPass123', 'confirm_password': 'NewPass123'},
            follow_redirects=False,
        )
        assert bad_reset.status_code == 302
        assert '/auth/forgot-password' in bad_reset.location

        # Signed token accepted
        ok_reset = client.post(
            f'/auth/reset-password/{token}',
            data={'password': 'NewPass123', 'confirm_password': 'NewPass123'},
            follow_redirects=False,
        )
        assert ok_reset.status_code == 302
        assert ok_reset.location.endswith('/auth/login')


def test_vote_gate_photo_validation_and_templates(monkeypatch):
    monkeypatch.setenv('ENCRYPTION_KEY', 'test-encryption-key-123')
    app = create_app(TestConfig)
    with app.app_context():
        admin = User(email='adm@example.com', first_name='Adm', last_name='One', national_id='ADM12345', is_admin=True, is_verified=True)
        admin.set_password('AdminPass123')
        voter = User(email='vot@example.com', first_name='Vot', last_name='One', national_id='VOT12345', is_verified=True)
        voter.set_password('VoterPass123')
        now = datetime.now()
        election = Election(
            title='Live Poll',
            description='Active poll',
            start_date=now - timedelta(minutes=10),
            end_date=now + timedelta(minutes=30),
            is_active=True,
        )
        db.session.add_all([admin, voter, election])
        db.session.commit()

        verified_c = Candidate(name='Verified', party='P1', bio='B', election_id=election.id, verified=True)
        pending_c = Candidate(name='Pending', party='P2', bio='B', election_id=election.id, verified=False)
        db.session.add_all([verified_c, pending_c])
        db.session.commit()
        eid, vid, pid = election.id, verified_c.id, pending_c.id

    with app.test_client() as client:
        # Admin upload validation & manage_elections ending_soon badge
        client.post('/auth/login', data={'email': 'adm@example.com', 'password': 'AdminPass123'})
        bad_upload = client.post(
            f'/admin/candidates/new/{eid}',
            data={'name': 'X', 'party': 'Y', 'bio': 'Z', 'photo': (io.BytesIO(b'bad'), 'shell.exe')},
            content_type='multipart/form-data',
            follow_redirects=True,
        )
        assert b'Invalid photo format' in bad_upload.data
        assert b'Active' in client.get('/admin/elections').data
        assert client.get(f'/election/{eid}/results').status_code == 200
        client.get('/auth/logout')

        # Voter checks
        client.post('/auth/login', data={'email': 'vot@example.com', 'password': 'VoterPass123'})
        dash_resp = client.get('/dashboard')
        assert dash_resp.status_code == 200

        # Unverified candidate blocked
        client.post(f'/vote/{eid}/{pid}', follow_redirects=True)
        assert Vote.query.count() == 0

        # Verified candidate succeeds & records encrypted ballot + audit log
        client.post(f'/vote/{eid}/{vid}', follow_redirects=True)
        assert Vote.query.count() == 1
        assert Vote.query.first().encrypted_vote is not None
        assert AuditLog.query.filter_by(action='VOTE_CAST').count() == 1


def test_face_recognition_capture_without_camera_and_decode(monkeypatch):
    import cv2

    class DummyCap:
        def isOpened(self):
            return False
        def release(self):
            pass

    monkeypatch.setattr(cv2, 'VideoCapture', lambda idx: DummyCap())
    fr = FaceRecognitionSystem()
    ok, enc, msg = fr.capture_face()
    assert ok is False and enc is None
    assert fr.decode_base64_image('invalid-data') is None

    # Shifted / zoomed facial variation passes while inverted face fails
    import numpy as np
    ys, xs = np.mgrid[0:100, 0:100]
    base_face = ((np.sin(xs / 6.0) * 60 + np.cos(ys / 5.0) * 60 + 128)).clip(0, 255).astype(np.uint8)
    shifted_face = np.roll(base_face, (4, 3), axis=(0, 1))
    inverted_face = (255 - base_face).astype(np.uint8)
    matched, _, _ = fr.verify_encodings(base_face, shifted_face)
    rejected, _, _ = fr.verify_encodings(base_face, inverted_face)
    assert matched is True
    assert rejected is False


def test_admin_dashboard_cycle_filter_and_turnout_modes():
    app = create_app(TestConfig)
    with app.app_context():
        admin = User(email='cyc_adm@example.com', first_name='Cyc', last_name='Adm', national_id='CYC12345', is_admin=True, is_verified=True)
        admin.set_password('AdminPass123')
        now = datetime.now()
        active_el = Election(title='Cycle Active Poll', description='A', start_date=now - timedelta(hours=1), end_date=now + timedelta(hours=2), is_active=True)
        upcoming_el = Election(title='Cycle Upcoming Poll', description='U', start_date=now + timedelta(hours=2), end_date=now + timedelta(hours=5), is_active=True)
        ended_el = Election(title='Cycle Ended Poll', description='E', start_date=now - timedelta(hours=5), end_date=now - timedelta(hours=2), is_active=True)
        inactive_el = Election(title='Cycle Inactive Poll', description='I', start_date=now - timedelta(hours=1), end_date=now + timedelta(hours=2), is_active=False)
        db.session.add_all([admin, active_el, upcoming_el, ended_el, inactive_el])
        db.session.commit()

    with app.test_client() as client:
        client.post('/auth/login', data={'email': 'cyc_adm@example.com', 'password': 'AdminPass123'})

        r_active = client.get('/admin/?cycle=active')
        assert r_active.status_code == 200
        assert b'Cycle Active Poll' in r_active.data
        assert b'Cycle Upcoming Poll' not in r_active.data
        assert b'TURNOUT_MODES' in r_active.data

        r_upcoming = client.get('/admin/?cycle=upcoming')
        assert b'Cycle Upcoming Poll' in r_upcoming.data
        assert b'Cycle Active Poll' not in r_upcoming.data

        r_ended = client.get('/admin/?cycle=ended')
        assert b'Cycle Ended Poll' in r_ended.data
        assert b'Cycle Active Poll' not in r_ended.data

        r_inactive = client.get('/admin/?cycle=inactive')
        assert b'Cycle Inactive Poll' in r_inactive.data
        assert b'Cycle Active Poll' not in r_inactive.data


def test_auth_green_flash_and_face_registration_login(monkeypatch):
    import base64
    import numpy as np
    from backend.src.routes import auth as auth_routes

    app = create_app(TestConfig)
    with app.app_context():
        db.create_all()

    # Create deterministic 100x100 grayscale gradient patterns for match/mismatch testing
    ys, xs = np.mgrid[0:100, 0:100]
    face_a = ((xs * 2 + ys) % 256).astype(np.uint8)
    face_b = (255 - face_a).astype(np.uint8)

    dummy_png = base64.b64encode(b'\x89PNG\r\n\x1a\n' + b'\x00' * 16).decode('ascii')
    data_a = f'data:image/jpeg;base64,FACEA_{dummy_png}'
    data_b = f'data:image/jpeg;base64,FACEB_{dummy_png}'

    def fake_decode(data_url):
        if data_url.startswith('data:image/jpeg;base64,FACEA_'):
            return np.full((100, 100, 3), 1, dtype=np.uint8)
        if data_url.startswith('data:image/jpeg;base64,FACEB_'):
            return np.full((100, 100, 3), 2, dtype=np.uint8)
        return None

    def fake_extract(img):
        if img is None:
            return None
        val = int(img[0, 0, 0])
        if val == 1:
            return face_a
        if val == 2:
            return face_b
        return None

    monkeypatch.setattr(auth_routes.face_recognition_system, 'decode_base64_image', fake_decode)
    monkeypatch.setattr(auth_routes.face_recognition_system, 'get_face_encoding', fake_extract)

    with app.test_client() as client:
        assert client.get('/assets/js/face_capture.js').status_code == 200

        # Check-face preview endpoint rejects bad image and accepts valid face
        bad_chk = client.post('/auth/check-face', json={'face_data': 'not-an-image'})
        assert bad_chk.status_code == 400
        assert bad_chk.get_json()['ok'] is False

        ok_chk = client.post('/auth/check-face', json={'face_data': data_a})
        assert ok_chk.status_code == 200
        assert ok_chk.get_json()['ok'] is True

        # Register with invalid face snapshot should fail in-page with error
        bad_reg = client.post('/auth/register', data={
            'first_name': 'Jane',
            'last_name': 'Doe',
            'email': 'faceuser@example.com',
            'national_id': 'FACE001',
            'password': 'Password123',
            'confirm_password': 'Password123',
            'face_data': 'invalid-snapshot',
        })
        assert bad_reg.status_code == 200
        assert b'No clear single face detected' in bad_reg.data

        # Register with valid face snapshot succeeds & displays green success banner on login
        ok_reg = client.post('/auth/register', data={
            'first_name': 'Jane',
            'last_name': 'Doe',
            'email': 'faceuser@example.com',
            'national_id': 'FACE001',
            'password': 'Password123',
            'confirm_password': 'Password123',
            'face_data': data_a,
        }, follow_redirects=True)
        assert ok_reg.status_code == 200
        assert b'Registration successful with biometric Face ID enrolled' in ok_reg.data
        assert b'bg-emerald-600' in ok_reg.data

        # Login without face_data must be blocked for face-enrolled accounts
        no_face_login = client.post('/auth/login', data={
            'email': 'faceuser@example.com',
            'password': 'Password123',
        })
        assert no_face_login.status_code == 200
        assert b'Biometric face verification is required' in no_face_login.data

        # Login with mismatched face must be blocked
        wrong_face_login = client.post('/auth/login', data={
            'email': 'faceuser@example.com',
            'password': 'Password123',
            'face_data': data_b,
        })
        assert wrong_face_login.status_code == 200
        assert b'did not match your enrolled profile' in wrong_face_login.data

        # Login with matching face succeeds and renders green success banner
        good_login = client.post('/auth/login', data={
            'email': 'faceuser@example.com',
            'password': 'Password123',
            'face_data': data_a,
        }, follow_redirects=True)
        assert good_login.status_code == 200
        assert b'Biometric face verification passed' in good_login.data
        assert b'bg-emerald-600' in good_login.data


def test_admin_manage_users_unverify_and_delete():
    from backend.src.models.notification import Notification
    from backend.src.models.query import Query

    app = create_app(TestConfig)
    with app.app_context():
        admin = User(email='adm_u@example.com', first_name='Adm', last_name='User', national_id='ADMU01', is_admin=True, is_verified=True)
        admin.set_password('AdminPass123')
        voter = User(email='vot_u@example.com', first_name='Vot', last_name='User', national_id='VOTU01', is_verified=True)
        voter.set_password('VoterPass123')
        now = datetime.now()
        el = Election(title='Del Poll', description='D', start_date=now - timedelta(hours=1), end_date=now + timedelta(hours=2), is_active=True)
        db.session.add_all([admin, voter, el])
        db.session.commit()

        cand = Candidate(name='C1', party='P1', bio='B', election_id=el.id, verified=True)
        db.session.add(cand)
        db.session.commit()

        db.session.add(Vote(user_id=voter.id, election_id=el.id, candidate_id=cand.id))
        db.session.add(Notification(user_id=voter.id, title='Hi', message='Msg'))
        db.session.add(Query(user_id=voter.id, message='Help?'))
        db.session.commit()
        record_audit(action='TEST_USER_EVENT', user_id=voter.id, entity_type='User', entity_id=voter.id, details='Created')
        vid, aid = voter.id, admin.id

    with app.test_client() as client:
        client.post('/auth/login', data={'email': 'adm_u@example.com', 'password': 'AdminPass123'})

        # Unverify button present on verified user
        page = client.get('/admin/users')
        assert page.status_code == 200
        assert b'Unverify' in page.data and b'Delete' in page.data

        # Unverify verified voter
        r_unv = client.post(f'/admin/user/{vid}/unverify', follow_redirects=True)
        assert r_unv.status_code == 200
        assert b'has been unverified' in r_unv.data
        with app.app_context():
            assert db.session.get(User, vid).is_verified is False

        # Re-approve voter
        r_ver = client.post(f'/admin/user/{vid}/verify', follow_redirects=True)
        assert r_ver.status_code == 200
        with app.app_context():
            assert db.session.get(User, vid).is_verified is True

        # Admin cannot unverify or delete themselves
        assert b'cannot unverify your own' in client.post(f'/admin/user/{aid}/unverify', follow_redirects=True).data
        assert b'cannot remove your own' in client.post(f'/admin/user/{aid}/remove', follow_redirects=True).data

        # Delete voter cleanly despite Vote, Notification, Query, and AuditLog rows
        r_del = client.post(f'/admin/user/{vid}/remove', follow_redirects=True)
        assert r_del.status_code == 200
        assert b'has been deleted' in r_del.data
        with app.app_context():
            assert db.session.get(User, vid) is None
            assert verify_audit_chain()['valid'] is True


def test_election_notifications_dynamic_url_and_https_email_api(monkeypatch):
    import json
    from flask_mail import Message
    from backend.src.models.notification import Notification
    from backend.src.services import email_notifications

    class MailConfig(TestConfig):
        APP_BASE_URL = 'https://chanagoudasp.pythonanywhere.com/'
        BREVO_API_KEY = 'test-brevo-key'
        MAIL_DEFAULT_SENDER = 'sender@example.com "Smart-Elect"'
        MAIL_SUPPRESS_SEND = False
        TESTING = False

    captured_calls = []

    class DummyResp:
        status = 201
        def __enter__(self):
            return self
        def __exit__(self, *args):
            return False

    def fake_urlopen(req, timeout=15):
        captured_calls.append({
            'url': req.full_url,
            'headers': dict(req.header_items()),
            'body': json.loads(req.data.decode('utf-8')),
        })
        return DummyResp()

    monkeypatch.setattr(email_notifications.urllib.request, 'urlopen', fake_urlopen)

    app = create_app(MailConfig)
    with app.app_context():
        db.create_all()
        verified_voter = User(email='v1@example.com', first_name='Ver', last_name='Voter', national_id='V100', is_verified=True)
        verified_voter.set_password('Pass123')
        unverified_voter = User(email='v2@example.com', first_name='Unv', last_name='Voter', national_id='V101', is_verified=False)
        unverified_voter.set_password('Pass123')
        now = datetime.now()
        el = Election(title='Mail Test Election', description='Desc', start_date=now + timedelta(hours=1), end_date=now + timedelta(hours=5), is_active=True)
        db.session.add_all([verified_voter, unverified_voter, el])
        db.session.commit()

        assert email_notifications.resolve_app_url('/auth/login') == 'https://chanagoudasp.pythonanywhere.com/auth/login'

        vote_url = email_notifications.resolve_app_url(f'/election/{el.id}')
        announcement_msg = 'A new election "Mail Test Election" has been scheduled.'
        rendered = app.jinja_env.get_template('email/new_election.html').render(
            user=verified_voter,
            election=el,
            announcement_message=announcement_msg,
            vote_url=vote_url,
            login_url=email_notifications.resolve_app_url('/auth/login'),
        )
        assert f'https://chanagoudasp.pythonanywhere.com/election/{el.id}' in rendered
        assert 'Vote Now' in rendered
        assert 'Mail Test Election' in rendered and 'has been scheduled.' in rendered
        assert '127.0.0.1:5000' not in rendered

        assert email_notifications.resolve_sender(app) == ('Smart-Elect', 'sender@example.com')

        msg = Message(
            subject='Test',
            recipients=[verified_voter.email],
            sender=email_notifications.resolve_sender(app),
            html=rendered,
        )
        email_notifications.send_email_message(app, msg)
        assert len(captured_calls) == 1
        assert captured_calls[0]['url'] == 'https://api.brevo.com/v3/smtp/email'
        assert captured_calls[0]['body']['sender']['email'] == 'sender@example.com'
        assert captured_calls[0]['body']['to'] == [{'email': 'v1@example.com'}]

        # notify_new_election creates in-app notification for verified voter only and dispatches synchronously
        res = email_notifications.notify_new_election(el)
        assert res['notified_voters'] == 1
        assert res['sent'] == 2
        assert res['failed'] == 0
        notifs = Notification.query.all()
        assert len(notifs) == 1
        assert notifs[0].user_id == verified_voter.id


def test_mail_forwarding_for_new_election_and_password_reset(monkeypatch):
    import re
    from backend.src.extensions import mail
    from backend.src.services import email_notifications

    class SmtpCaptureConfig(TestConfig):
        APP_BASE_URL = 'https://chanagoudasp.pythonanywhere.com'
        BREVO_API_KEY = ''
        RESEND_API_KEY = ''
        SENDGRID_API_KEY = ''
        MAIL_USERNAME = 'sender@example.com'
        MAIL_PASSWORD = 'app-password'
        MAIL_DEFAULT_SENDER = '"Smart-Elect" <sender@example.com>'
        MAIL_SUPPRESS_SEND = False
        TESTING = False

    sent_messages = []
    monkeypatch.setattr(mail, 'send', lambda msg: sent_messages.append(msg))
    monkeypatch.setattr(email_notifications, 'mail', mail)

    app = create_app(SmtpCaptureConfig)
    with app.app_context():
        db.create_all()
        admin = User(email='adm_mail@example.com', first_name='Adm', last_name='Boss', national_id='AM1', is_admin=True, is_verified=True)
        admin.set_password('AdminPass123')
        v1 = User(email='voter1@example.com', first_name='Vone', last_name='User', national_id='VM1', is_verified=True)
        v1.set_password('Pass1234')
        v2 = User(email='voter2@example.com', first_name='Vtwo', last_name='User', national_id='VM2', is_verified=True)
        v2.set_password('Pass1234')
        unv = User(email='unverified@example.com', first_name='Unv', last_name='User', national_id='VM3', is_verified=False)
        unv.set_password('Pass1234')
        db.session.add_all([admin, v1, v2, unv])
        db.session.commit()

    with app.test_client() as client:
        # 1. Admin creates a new election -> emails forwarded to every verified user + admin copy
        client.post('/auth/login', data={'email': 'adm_mail@example.com', 'password': 'AdminPass123'})
        start_d = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')
        end_d = (datetime.now() + timedelta(days=2)).strftime('%Y-%m-%d')
        resp = client.post('/admin/elections/new', data={
            'title': 'Broadcast Verification Poll',
            'description': 'Testing multi-voter mail forwarding',
            'start_date_date': start_d,
            'start_date_time': '09:00 AM',
            'end_date_date': end_d,
            'end_date_time': '05:00 PM',
        }, follow_redirects=True)
        assert resp.status_code == 200
        assert b'Announcement email sent to 4 recipient(s).' in resp.data

        all_recipients = [addr for msg in sent_messages for addr in msg.recipients]
        assert 'voter1@example.com' in all_recipients
        assert 'voter2@example.com' in all_recipients
        assert 'adm_mail@example.com' in all_recipients
        assert 'sender@example.com' in all_recipients
        assert 'unverified@example.com' not in all_recipients

        voter_msg = next(m for m in sent_messages if m.recipients == ['voter1@example.com'])
        assert 'Vote Now' in voter_msg.html
        assert 'https://chanagoudasp.pythonanywhere.com/election/' in voter_msg.html

        client.get('/auth/logout')

        # 2. Password reset -> forwards reset link email to both verified & unverified users
        sent_messages.clear()
        fp_resp = client.post('/auth/forgot-password', data={'email': 'voter1@example.com'}, follow_redirects=True)
        assert fp_resp.status_code == 200
        assert len(sent_messages) == 1
        assert sent_messages[0].recipients == ['voter1@example.com']
        match = re.search(r'https://chanagoudasp\.pythonanywhere\.com(/auth/reset-password/[^\s]+)', sent_messages[0].body)
        assert match, sent_messages[0].body

        # Follow reset link and update password
        reset_path = match.group(1)
        rp_resp = client.post(reset_path, data={
            'password': 'NewStrongPassword123',
            'confirm_password': 'NewStrongPassword123',
        }, follow_redirects=True)
        assert rp_resp.status_code == 200
        assert b'Password reset successful' in rp_resp.data

        # Confirm login works with new password
        login_resp = client.post('/auth/login', data={
            'email': 'voter1@example.com',
            'password': 'NewStrongPassword123',
        }, follow_redirects=True)
        assert login_resp.status_code == 200
        assert b'Login successful' in login_resp.data


def test_voter_results_hub_charts_and_sidebar_menu():
    import json
    import re

    app = create_app(TestConfig)
    with app.app_context():
        db.create_all()
        now = datetime.now()
        v1 = User(email='res_v1@example.com', first_name='Vone', last_name='Voter', national_id='RV1', is_verified=True)
        v1.set_password('Pass1234')
        v2 = User(email='res_v2@example.com', first_name='Vtwo', last_name='Voter', national_id='RV2', is_verified=True)
        v2.set_password('Pass1234')
        v3 = User(email='res_v3@example.com', first_name='Vthree', last_name='Voter', national_id='RV3', is_verified=True)
        v3.set_password('Pass1234')

        active_el = Election(
            title='Open Live Election',
            description='Still accepting votes',
            start_date=now - timedelta(hours=1),
            end_date=now + timedelta(days=2),
            is_active=True,
        )
        ended_el = Election(
            title='Concluded City Election',
            description='Final certified tally',
            start_date=now - timedelta(days=3),
            end_date=now - timedelta(hours=1),
            is_active=False,
        )
        db.session.add_all([v1, v2, v3, active_el, ended_el])
        db.session.commit()

        c1 = Candidate(name='Alice Green', party='Green Alliance', bio='Bio 1', election_id=ended_el.id, verified=True)
        c2 = Candidate(name='Bob Civic', party='Civic Front', bio='Bio 2', election_id=ended_el.id, verified=True)
        c_live = Candidate(name='Live Cand', party='Live Party', bio='Bio L', election_id=active_el.id, verified=True)
        db.session.add_all([c1, c2, c_live])
        db.session.commit()

        db.session.add_all([
            Vote(user_id=v1.id, election_id=ended_el.id, candidate_id=c1.id, encrypted_vote='enc1'),
            Vote(user_id=v2.id, election_id=ended_el.id, candidate_id=c1.id, encrypted_vote='enc2'),
            Vote(user_id=v3.id, election_id=ended_el.id, candidate_id=c2.id, encrypted_vote='enc3'),
            Vote(user_id=v1.id, election_id=active_el.id, candidate_id=c_live.id, encrypted_vote='enc_live'),
        ])
        db.session.commit()
        active_id, ended_id = active_el.id, ended_el.id

    with app.test_client() as client:
        # Unauthenticated redirects to login
        unauth = client.get('/results', follow_redirects=False)
        assert unauth.status_code == 302
        assert '/auth/login' in unauth.headers.get('Location', '')

        client.post('/auth/login', data={'email': 'res_v1@example.com', 'password': 'Pass1234'})

        # Sidebar order: Active Ballots followed directly by Results
        dash_html = client.get('/dashboard').data.decode('utf-8')
        sidebar = re.search(r'<nav id="sidebar-nav".*?</nav>', dash_html, re.S).group(0)
        pos_ballots = sidebar.index('href="/elections"')
        pos_results = sidebar.index('href="/results"')
        pos_guide = sidebar.index('href="/help"')
        assert pos_ballots < pos_results < pos_guide

        # Voter results hub renders concluded election with Pie & Bar chart series
        res = client.get('/results')
        assert res.status_code == 200
        html = res.data.decode('utf-8')
        assert 'id="results-pie-canvas"' in html
        assert 'id="results-bar-canvas"' in html
        assert 'Alice Green' in html and 'Bob Civic' in html
        assert 'Vote Share Distribution' in html
        assert 'Candidate Vote Comparison' in html
        payload_match = re.search(r'<script id="results-chart-payload" type="application/json">(.*?)</script>', html, re.S)
        assert payload_match
        chart_data = json.loads(payload_match.group(1))
        assert chart_data['labels'] == ['Alice Green', 'Bob Civic']
        assert chart_data['votes'] == [2, 1]
        assert chart_data['percentages'] == [66.67, 33.33]

        # Voter cannot peek at active (unended) election tallies via query param
        peek = client.get(f'/results?election_id={active_id}')
        assert peek.status_code == 200
        peek_html = peek.data.decode('utf-8')
        assert 'Results will be available after the election ends.' in peek_html
        assert 'Live Cand' not in peek_html

        # Individual election results page also renders chart canvases
        ind = client.get(f'/election/{ended_id}/results')
        assert ind.status_code == 200
        ind_html = ind.data.decode('utf-8')
        assert 'id="results-pie-canvas"' in ind_html
        assert 'id="results-bar-canvas"' in ind_html


def test_https_email_api_failure_falls_back_to_smtp(monkeypatch):
    import io as pyio
    import urllib.error
    from flask_mail import Message
    from backend.src.extensions import mail
    from backend.src.services import email_notifications

    class DualTransportConfig(TestConfig):
        SENDGRID_API_KEY = 'invalid-sg-key'
        BREVO_API_KEY = ''
        RESEND_API_KEY = ''
        MAIL_USERNAME = 'sender@example.com'
        MAIL_PASSWORD = 'app-password'
        MAIL_DEFAULT_SENDER = '"Smart-Elect" <sender@example.com>'
        MAIL_SUPPRESS_SEND = False
        TESTING = False

    def fail_urlopen(req, timeout=15):
        raise urllib.error.HTTPError(
            req.full_url, 401, 'Unauthorized', {}, pyio.BytesIO(b'{"errors":[{"message":"unauthorized"}]}')
        )

    smtp_sent = []
    monkeypatch.setattr(email_notifications.urllib.request, 'urlopen', fail_urlopen)
    monkeypatch.setattr(mail, 'send', lambda msg: smtp_sent.append(msg))
    monkeypatch.setattr(email_notifications, 'mail', mail)

    app = create_app(DualTransportConfig)
    with app.app_context():
        msg = Message(
            subject='Fallback Check',
            recipients=['voter@example.com'],
            sender=email_notifications.resolve_sender(app),
            body='Testing fallback delivery',
        )
        email_notifications.send_email_message(app, msg)

    assert len(smtp_sent) == 1
    assert smtp_sent[0].recipients == ['voter@example.com']
