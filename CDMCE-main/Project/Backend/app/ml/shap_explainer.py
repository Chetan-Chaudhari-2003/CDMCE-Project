from app.ml.model_loader import get_global_shap_df

def get_global_explainability():
    shap_df = get_global_shap_df()
    return shap_df.to_dict(orient='records')