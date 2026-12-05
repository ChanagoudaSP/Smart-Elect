from functools import wraps
from flask import flash, redirect, url_for
from flask_login import current_user


def admin_required(message='You do not have permission to access this page'):
    """Decorator factory or direct decorator enforcing administrator access."""
    if callable(message):
        func = message
        return _wrap_admin(func, 'You do not have permission to access this page')

    def decorator(func):
        return _wrap_admin(func, message)

    return decorator


def _wrap_admin(func, message):
    @wraps(func)
    def decorated_function(*args, **kwargs):
        if not current_user.is_authenticated or not current_user.is_admin:
            flash(message, 'danger')
            return redirect(url_for('main.index'))
        return func(*args, **kwargs)
    return decorated_function
