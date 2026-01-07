from flask_cors import CORS
from app import create_app

app = create_app()
CORS(app, supports_credentials=True)  # <--- This line is important

if __name__ == '__main__':
    app.run(debug=True)
