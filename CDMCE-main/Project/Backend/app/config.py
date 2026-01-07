import os

# Get the absolute path to the instance directory
basedir = os.path.abspath(os.path.dirname(__file__))
instance_path = os.path.abspath(os.path.join(basedir, '..', 'instance'))
db_path = os.path.join(instance_path, 'users.db')

SECRET_KEY = 'your-secret-key-here'
SQLALCHEMY_DATABASE_URI = f'sqlite:///{db_path}'
SQLALCHEMY_TRACK_MODIFICATIONS = False
