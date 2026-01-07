from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_login import LoginManager
from flask_session import Session  # <-- Add this import
from app.config import SECRET_KEY, SQLALCHEMY_DATABASE_URI, SQLALCHEMY_TRACK_MODIFICATIONS

db = SQLAlchemy()
bcrypt = Bcrypt()
login_manager = LoginManager()

from app.models.user import User  # make sure this is after db init

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

def create_app():
    app = Flask(__name__)
    app.config['SECRET_KEY'] = SECRET_KEY
    app.config['SQLALCHEMY_DATABASE_URI'] = SQLALCHEMY_DATABASE_URI
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = SQLALCHEMY_TRACK_MODIFICATIONS

    # Flask-Session settings
    app.config['SESSION_TYPE'] = 'filesystem'  # Store sessions in the filesystem, or you could use Redis in production
    app.config['SESSION_PERMANENT'] = False  # This will ensure session cookies are not permanent
    app.config['SESSION_USE_SIGNER'] = True
    app.config['SESSION_KEY_PREFIX'] = 'yourapp:'  # Avoid conflicts

    Session(app)  # Initialize Flask-Session

    db.init_app(app)
    bcrypt.init_app(app)
    login_manager.init_app(app)

    from app.routes.auth import auth_bp
    app.register_blueprint(auth_bp, url_prefix='/auth')
    
    # Register the prediction blueprint
    from app.routes.prediction import prediction_bp
    app.register_blueprint(prediction_bp, url_prefix='/predict')
    
    from app.routes.shap import shap_bp
    app.register_blueprint(shap_bp, url_prefix='/shap')

    
    with app.app_context():
        db.create_all()

    return app
