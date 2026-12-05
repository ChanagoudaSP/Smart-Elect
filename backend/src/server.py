import logging
import os
import sys

from werkzeug.serving import WSGIRequestHandler

# Ensure project root is on sys.path when executed directly (python backend/src/server.py)
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)


def setup_logging():
    log_dir = os.path.join(PROJECT_ROOT, 'logs')
    os.makedirs(log_dir, exist_ok=True)

    root_logger = logging.getLogger()
    root_logger.setLevel(logging.INFO)

    console_handler = logging.StreamHandler()
    console_handler.setLevel(logging.INFO)
    formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
    console_handler.setFormatter(formatter)
    root_logger.addHandler(console_handler)

    log_file = os.path.join(log_dir, 'smart_elect.log')
    file_handler = logging.FileHandler(log_file, delay=True)
    file_handler.setLevel(logging.INFO)
    file_handler.setFormatter(formatter)
    root_logger.addHandler(file_handler)


setup_logging()

from backend.src.app import create_app

app = create_app()

if __name__ == '__main__':
    WSGIRequestHandler.protocol_version = 'HTTP/1.1'
    env_file = os.path.join(PROJECT_ROOT, '.env')
    extra_files = [env_file] if os.path.exists(env_file) else None
    app.run(
        host='127.0.0.1',
        port=5000,
        debug=True,
        threaded=True,
        processes=1,
        extra_files=extra_files,
    )
