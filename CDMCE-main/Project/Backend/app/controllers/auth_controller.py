from flask import request, jsonify, session
from app import db, bcrypt
from app.models.user import User
from flask_login import login_user, logout_user, login_required, current_user

def register_user():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({'error': 'Username and password are required'}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({'error': 'Username already exists'}), 409

    hashed_pw = bcrypt.generate_password_hash(password).decode('utf-8')
    new_user = User(username=username, password=hashed_pw)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({'message': 'User registered successfully'}), 201

def login_user_controller():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    user = User.query.filter_by(username=username).first()
    if user and bcrypt.check_password_hash(user.password, password):
        login_user(user)
        return jsonify({'message': 'Login successful'}), 200
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

# @login_required
# def logout_user_controller():
#     logout_user()
#     return jsonify({'message': 'Logged out successfully'}), 200

@login_required
def logout_user_controller():
    logout_user()
    # Explicitly clearing session cookie (if needed)
    session.pop('_flashes', None)  # Remove session-related data, if needed
    return jsonify({'message': 'Logged out successfully'}), 200


def check_status():
    if current_user.is_authenticated:
        return jsonify({'logged_in': True, 'username': current_user.username}), 200
    return jsonify({'logged_in': False}), 401