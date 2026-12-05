from flask_login import LoginManager
from flask_mail import Mail
from flask_sqlalchemy import SQLAlchemy
from flask_wtf.csrf import CSRFProtect

db = SQLAlchemy()
login_manager = LoginManager()
mail = Mail()
csrf = CSRFProtect()


@login_manager.user_loader
def load_user(user_id):
    from backend.src.models.models import User
    return db.session.get(User, int(user_id))
