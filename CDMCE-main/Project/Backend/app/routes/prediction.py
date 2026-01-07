from flask import Blueprint
from app.controllers.prediction_controller import predict_route  # Correct import

# Create the prediction blueprint
prediction_bp = Blueprint('prediction_bp', __name__)

# Register the /predict route to handle prediction requests
prediction_bp.route('/predict', methods=['POST'])(predict_route)