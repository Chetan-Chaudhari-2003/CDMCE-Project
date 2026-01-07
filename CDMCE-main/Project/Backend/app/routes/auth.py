from flask import Blueprint
from app.controllers.auth_controller import register_user, login_user_controller, logout_user_controller, check_status

auth_bp = Blueprint('auth_bp', __name__)

auth_bp.route('/signup', methods=['POST'])(register_user)
auth_bp.route('/login', methods=['POST'])(login_user_controller)
auth_bp.route('/logout', methods=['POST'])(logout_user_controller)
auth_bp.route('/status', methods=['GET'])(check_status)  # 👈 Added line