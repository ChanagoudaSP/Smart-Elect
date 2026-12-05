import os
from dotenv import load_dotenv

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
FRONTEND_DIR = os.path.join(PROJECT_ROOT, 'frontend')

load_dotenv(os.path.join(PROJECT_ROOT, '.env'))


class DatabaseConfig:
    SQLALCHEMY_DATABASE_URI = (
        os.environ.get('SQLALCHEMY_DATABASE_URI')
        or f"sqlite:///{os.path.join(PROJECT_ROOT, 'instance', 'smart_elect.db')}"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_POOL_RECYCLE = 280
