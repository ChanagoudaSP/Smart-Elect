import logging
import os

import pymysql
from dotenv import load_dotenv
from flask import Blueprint, Flask, render_template
from jinja2 import ChoiceLoader, FileSystemLoader

from backend.src.config import Config, FRONTEND_DIR, PROJECT_ROOT
from backend.src.extensions import csrf, db, login_manager, mail

pymysql.install_as_MySQLdb()
load_dotenv(os.path.join(PROJECT_ROOT, '.env'))


def create_app(config_class=Config):
    public_dir = os.path.join(FRONTEND_DIR, 'public')
    src_dir = os.path.join(FRONTEND_DIR, 'src')

    app = Flask(
        __name__,
        static_folder=public_dir,
        static_url_path='/static',
        template_folder=src_dir,
        instance_path=os.path.join(PROJECT_ROOT, 'instance'),
    )
    app.config.from_object(config_class)

    # Load templates cleanly across layouts/, components/, and pages/
    app.jinja_loader = ChoiceLoader([
        FileSystemLoader(src_dir),
        FileSystemLoader(os.path.join(src_dir, 'layouts')),
        FileSystemLoader(os.path.join(src_dir, 'pages')),
    ])

    # Serve frontend/src/assets (styles, scripts, fonts) under /assets
    frontend_assets_bp = Blueprint(
        'frontend_assets',
        __name__,
        static_folder=os.path.join(src_dir, 'assets'),
        static_url_path='/assets',
    )
    app.register_blueprint(frontend_assets_bp)

    os.makedirs(app.instance_path, exist_ok=True)
    os.makedirs(os.path.join(public_dir, 'uploads', 'candidates'), exist_ok=True)

    # Initialize Flask extensions
    db.init_app(app)
    login_manager.init_app(app)
    login_manager.login_view = 'auth.login'
    mail.init_app(app)
    csrf.init_app(app)

    # Register template filters
    from backend.src.middleware.template_filters import register_template_filters
    register_template_filters(app)

    # Set up logging
    if not app.debug:
        logs_dir = os.path.join(PROJECT_ROOT, 'logs')
        os.makedirs(logs_dir, exist_ok=True)
        file_handler = logging.FileHandler(os.path.join(logs_dir, 'smart_elect.log'))
        file_handler.setFormatter(logging.Formatter(
            '%(asctime)s %(levelname)s: %(message)s [in %(pathname)s:%(lineno)d]'
        ))
        file_handler.setLevel(logging.INFO)
        app.logger.addHandler(file_handler)
        app.logger.setLevel(logging.INFO)
        app.logger.info('Smart-Elect startup')

    with app.app_context():
        # Register blueprints
        from backend.src.routes import admin, ai_agent, auth, main, notifications
        app.register_blueprint(auth.bp)
        app.register_blueprint(main.bp)
        app.register_blueprint(admin.bp)
        app.register_blueprint(notifications.bp)
        app.register_blueprint(ai_agent.bp)

        # Register CLI commands
        from backend.src.cli import check_face_encodings, create_admin, delete_user, promote_admin, update_face_encoding
        app.cli.add_command(create_admin)
        app.cli.add_command(update_face_encoding)
        app.cli.add_command(check_face_encodings)
        app.cli.add_command(promote_admin)
        app.cli.add_command(delete_user)

        # Create database tables
        db.create_all()

        @app.errorhandler(500)
        def internal_error(error):
            db.session.rollback()
            app.logger.error('Server Error: %s', str(error))
            return render_template('errors/500.html'), 500

        @app.errorhandler(404)
        def not_found_error(error):
            return render_template('errors/404.html'), 404

        return app
