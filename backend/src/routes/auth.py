from urllib.parse import urlparse
from flask import Blueprint, current_app, render_template, redirect, url_for, flash, request, jsonify
from flask_login import login_user, logout_user, login_required, current_user
from flask_mail import Message
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from backend.src.models.models import User
from backend.src.extensions import db, mail
from backend.src.utils.face_recognition import FaceRecognitionSystem
import cv2
import numpy as np
import logging
import re

# Configure logging
logger = logging.getLogger(__name__)

bp = Blueprint('auth', __name__, url_prefix='/auth')
face_recognition_system = FaceRecognitionSystem()

RESET_TOKEN_SALT = 'password-reset-salt'
RESET_TOKEN_MAX_AGE = 3600


def _is_safe_redirect_target(target):
    """Allow only relative redirects on the current host."""
    if not target:
        return False
    parsed = urlparse(target)
    return not parsed.scheme and not parsed.netloc and target.startswith('/') and not target.startswith('//')


def _get_reset_serializer():
    return URLSafeTimedSerializer(current_app.config['SECRET_KEY'])


def _extract_face_from_form():
    """Extract a 100x100 face encoding from submitted base64 face_data, if provided."""
    face_data = (request.form.get('face_data') or '').strip()
    if not face_data:
        return None
    img = face_recognition_system.decode_base64_image(face_data)
    if img is None:
        return None
    return face_recognition_system.get_face_encoding(img)


@bp.route('/check-face', methods=['POST'])
def check_face():
    """Validate that a captured or uploaded browser face image contains a single clear face."""
    payload = request.get_json(silent=True) or request.form
    face_data = (payload.get('face_data') or '').strip() if payload else ''
    if not face_data:
        return jsonify({'ok': False, 'message': 'No face image provided.'}), 400

    img = face_recognition_system.decode_base64_image(face_data)
    if img is None:
        return jsonify({'ok': False, 'message': 'Invalid image format. Please capture a valid photo.'}), 400

    face_encoding = face_recognition_system.get_face_encoding(img)
    if face_encoding is None or getattr(face_encoding, 'shape', None) != (100, 100):
        return jsonify({
            'ok': False,
            'message': 'No clear single face detected. Please center your face in good lighting and try again.'
        }), 200

    return jsonify({'ok': True, 'message': 'Face detected and ready!'})


@bp.route('/register', methods=['GET', 'POST'])
def register():
    if current_user.is_authenticated:
        return redirect(url_for('admin.dashboard' if current_user.is_admin else 'main.index'))

    if request.method == 'POST':
        email = request.form.get('email', '').strip().lower()
        password = request.form.get('password', '')
        confirm_password = request.form.get('confirm_password', password)
        first_name = request.form.get('first_name', '').strip()
        last_name = request.form.get('last_name', '').strip()
        national_id = (request.form.get('national_id') or '').strip() or None
        face_data = (request.form.get('face_data') or '').strip()

        def _rerender_error(msg):
            flash(msg, 'error')
            return render_template('auth/register.html', form_data=request.form)

        if not email or not password or not first_name or not last_name:
            return _rerender_error('Please fill in all required fields.')

        if password != confirm_password:
            return _rerender_error('Passwords do not match.')

        # Validate input
        if User.query.filter_by(email=email).first():
            return _rerender_error('Email already registered')

        if national_id and User.query.filter_by(national_id=national_id).first():
            return _rerender_error('National ID already registered')

        # Validate first and last name: only allow letters (upper/lowercase)
        if not re.fullmatch(r"[A-Za-z]+", first_name):
            return _rerender_error('First name must contain only letters (A-Z, a-z)')
        if not re.fullmatch(r"[A-Za-z]+", last_name):
            return _rerender_error('Last name must contain only letters (A-Z, a-z)')

        # Decode browser-submitted face capture if provided
        face_encoding = _extract_face_from_form() if face_data else None
        if face_data and (face_encoding is None or getattr(face_encoding, 'shape', None) != (100, 100)):
            return _rerender_error('No clear single face detected in your captured photo. Please retake a clear front-facing photo.')

        # Create new user
        user = User(
            email=email,
            first_name=first_name,
            last_name=last_name,
            national_id=national_id
        )
        user.set_password(password)

        if face_encoding is not None:
            user.set_face_encoding(face_encoding)

        db.session.add(user)
        db.session.commit()

        if face_encoding is not None:
            face_recognition_system.save_encoding_to_cache(email, face_encoding)
            flash('Registration successful with biometric Face ID enrolled! Please sign in.', 'success')
        else:
            logger.info("Face enrollment skipped during registration (no browser face capture provided).")
            flash('Registration successful! Please sign in.', 'success')

        return redirect(url_for('auth.login'))
    
    return render_template('auth/register.html', form_data={})


@bp.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('admin.dashboard' if current_user.is_admin else 'main.index'))

    if request.method == 'POST':
        email = request.form.get('email', '').strip().lower()
        password = request.form.get('password', '')
        
        user = User.query.filter_by(email=email).first()
        logger.info(f"Login attempt for email: {email}")
        
        if not user or not user.check_password(password):
            logger.error("Invalid email or password")
            flash('Invalid email or password', 'error')
            return render_template('auth/login.html', prefill_email=email)

        # Require and verify biometric match when the user has an enrolled face encoding
        face_data = (request.form.get('face_data') or '').strip()
        stored_encoding = user.get_face_encoding()
        if stored_encoding is not None:
            if not face_data:
                flash('Biometric face verification is required for this account. Please capture your face photo before signing in.', 'error')
                return render_template('auth/login.html', prefill_email=email)
            captured_img = face_recognition_system.decode_base64_image(face_data)
            captured_face = face_recognition_system.get_face_encoding(captured_img) if captured_img is not None else None
            if captured_face is None:
                flash('Face verification failed: no clear face detected in captured photo.', 'error')
                return render_template('auth/login.html', prefill_email=email)
            is_match, similarity, metrics = face_recognition_system.verify_encodings(stored_encoding, captured_face)
            if not is_match:
                logger.warning(
                    f"Biometric face mismatch for {email} (lbph={metrics['lbph']}, ncc={metrics['ncc']})"
                )
                flash('Biometric face verification did not match your enrolled profile.', 'error')
                return render_template('auth/login.html', prefill_email=email)
            logger.info(
                f"Biometric face verification successful for {email} (lbph={metrics['lbph']}, ncc={metrics['ncc']})"
            )

        logger.info("Password verification successful")
        login_user(user)
        if stored_encoding is not None:
            flash('Login successful! Biometric face verification passed.', 'success')
        else:
            flash('Login successful! Welcome back.', 'success')
        
        # Check if user is admin and redirect accordingly
        if user.is_admin:
            logger.info("Admin user detected, redirecting to admin dashboard")
            return redirect(url_for('admin.dashboard'))
        
        next_page = request.args.get('next')
        target = next_page if _is_safe_redirect_target(next_page) else url_for('main.index')
        logger.info(f"Redirecting to: {target}")
        return redirect(target)
    
    return render_template('auth/login.html', prefill_email='')


@bp.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('main.index'))


@bp.route('/forgot-password', methods=['GET', 'POST'])
def forgot_password():
    if request.method == 'POST':
        email = request.form.get('email', '').strip().lower()
        user = User.query.filter_by(email=email).first() if email else None
        if user:
            token = _get_reset_serializer().dumps(user.email, salt=RESET_TOKEN_SALT)
            from backend.src.services.email_notifications import (
                has_email_transport_configured,
                resolve_app_url,
                send_email_message,
            )
            reset_url = resolve_app_url(f'/auth/reset-password/{token}')
            sender = current_app.config.get('MAIL_DEFAULT_SENDER') or current_app.config.get('MAIL_USERNAME')
            if has_email_transport_configured(current_app):
                try:
                    msg = Message(
                        'Smart-Elect Password Reset',
                        recipients=[user.email],
                        sender=sender,
                        body=f'Use the following link to reset your password (valid for 1 hour): {reset_url}',
                    )
                    send_email_message(current_app._get_current_object(), msg)
                except Exception as exc:
                    logger.error(f"Failed to send password reset email: {exc}")
            else:
                logger.warning("Mail server not configured; password reset email not dispatched for %s.", user.email)

        flash('If an account with that email exists, a password reset link has been sent.', 'info')
        return redirect(url_for('auth.login'))
    return render_template('auth/forgot_password.html')


@bp.route('/reset-password', methods=['GET', 'POST'])
@bp.route('/reset-password/<token>', methods=['GET', 'POST'])
def reset_password(token=None):
    if not token:
        flash('Invalid or missing password reset token.', 'danger')
        return redirect(url_for('auth.forgot_password'))

    try:
        email = _get_reset_serializer().loads(token, salt=RESET_TOKEN_SALT, max_age=RESET_TOKEN_MAX_AGE)
    except (SignatureExpired, BadSignature):
        flash('This password reset link is invalid or has expired.', 'danger')
        return redirect(url_for('auth.forgot_password'))

    user = User.query.filter_by(email=email).first()
    if not user:
        flash('No account found for this password reset link.', 'danger')
        return redirect(url_for('auth.forgot_password'))

    if request.method == 'POST':
        password = request.form.get('password', '')
        confirm = request.form.get('confirm_password', '')
        if not password or password != confirm:
            flash('Passwords do not match.', 'danger')
            return redirect(url_for('auth.reset_password', token=token))
        user.set_password(password)
        db.session.commit()
        flash('Password reset successful. You can now log in.', 'success')
        return redirect(url_for('auth.login'))
    return render_template('auth/reset_password.html', token=token)


@bp.route('/restore-face', methods=['GET', 'POST'])
def restore_face():
    email = request.args.get('email') or request.form.get('email')
    if request.method == 'POST':
        password = request.form.get('password', '')
        email_clean = (email or '').strip().lower()
        if not email_clean or not password:
            flash('Email and password are required to restore face encoding.', 'danger')
            return redirect(url_for('auth.restore_face', email=email))

        user = User.query.filter_by(email=email_clean).first()
        if not user or not user.check_password(password):
            flash('Invalid email or password for face restore.', 'danger')
            return redirect(url_for('auth.restore_face', email=email))

        face_encoding = _extract_face_from_form()
        if face_encoding is None:
            success, face_encoding, message = face_recognition_system.capture_face()
            if not success:
                flash(f'Face restore failed: {message}', 'danger')
                return redirect(url_for('auth.restore_face', email=email))

        if face_encoding is None or getattr(face_encoding, 'shape', None) != (100, 100):
            flash('Face restore failed: Invalid face encoding captured.', 'danger')
            return redirect(url_for('auth.restore_face', email=email))

        user.set_face_encoding(face_encoding)
        db.session.commit()
        face_recognition_system.save_encoding_to_cache(email_clean, face_encoding)

        flash('Face encoding restored successfully. Please log in again.', 'success')
        return redirect(url_for('auth.login'))

    return render_template('auth/restore_face.html', email=email)