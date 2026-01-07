from flask import Blueprint, jsonify
from app.ml.shap_explainer import get_global_explainability

shap_bp = Blueprint('shap', __name__)

@shap_bp.route('/global', methods=['GET'])
def global_shap():
    return jsonify(get_global_explainability()), 200
