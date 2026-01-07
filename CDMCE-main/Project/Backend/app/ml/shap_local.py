import shap
import numpy as np
import pandas as pd
from app.ml.model_loader import get_gb_model, get_feature_list

# Load once (global for efficiency)
model = get_gb_model()
feature_list = get_feature_list()

# Initialize TreeExplainer (assuming GB model is tree-based)
explainer = shap.TreeExplainer(model)

def get_local_shap_explanation(input_df: pd.DataFrame):
    shap_values = explainer.shap_values(input_df)  # likely shape (1, n_features)

    pred_proba = model.predict_proba(input_df)[0]
    pred_class = np.argmax(pred_proba)

    # shap_values is 2D array: (1, n_features)
    local_shap = shap_values[0]

    explanation = []
    for feat, val in zip(feature_list, local_shap):
        explanation.append({
            "feature": feat,
            "shap_value": float(val),
            "abs_shap_value": abs(val)
        })

    explanation = sorted(explanation, key=lambda x: x["abs_shap_value"], reverse=True)

    return {
        "predicted_class": int(pred_class),
        "predicted_probabilities": pred_proba.tolist(),
        "explanation": explanation
    }
