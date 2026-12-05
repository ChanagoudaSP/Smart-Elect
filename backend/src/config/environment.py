import os
from backend.src.config.database import DatabaseConfig, FRONTEND_DIR, PROJECT_ROOT


class Config(DatabaseConfig):
    # Security
    SECRET_KEY = os.environ.get('SECRET_KEY') or os.urandom(32)

    # Flask-Mail settings
    MAIL_SERVER = os.environ.get('MAIL_SERVER', 'smtp.gmail.com')
    MAIL_PORT = int(os.environ.get('MAIL_PORT', 587))
    MAIL_USE_TLS = True
    MAIL_USERNAME = os.environ.get('MAIL_USERNAME')
    MAIL_PASSWORD = os.environ.get('MAIL_PASSWORD')
    MAIL_DEFAULT_SENDER = os.environ.get('MAIL_DEFAULT_SENDER', MAIL_USERNAME)
    MAIL_SUPPRESS_SEND = os.environ.get('MAIL_SUPPRESS_SEND', 'true').lower() == 'true'

    # Application settings
    APP_BASE_URL = os.environ.get('APP_BASE_URL', '').rstrip('/')
    BREVO_API_KEY = os.environ.get('BREVO_API_KEY')
    RESEND_API_KEY = os.environ.get('RESEND_API_KEY')
    SENDGRID_API_KEY = os.environ.get('SENDGRID_API_KEY')
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    UPLOAD_FOLDER = os.path.join(FRONTEND_DIR, 'public', 'uploads')
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
    PROJECT_ROOT = PROJECT_ROOT
    FRONTEND_DIR = FRONTEND_DIR

    # Security settings (enable SESSION_COOKIE_SECURE=true over HTTPS)
    SESSION_COOKIE_SECURE = os.environ.get('SESSION_COOKIE_SECURE', 'false').lower() == 'true'
    REMEMBER_COOKIE_SECURE = os.environ.get('REMEMBER_COOKIE_SECURE', 'false').lower() == 'true'
    SESSION_COOKIE_HTTPONLY = True
    REMEMBER_COOKIE_HTTPONLY = True
