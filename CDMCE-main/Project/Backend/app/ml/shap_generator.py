# # ml/shap_generator.py

# import shap
# import pandas as pd
# import joblib
# import os

# from app.ml.model_loader import get_gb_model, get_dice_dataframe

# def generate_shap_file():
#     print("[INFO] Loading model and data...")
#     model = get_gb_model()
#     df = get_dice_dataframe()

#     # Drop the target column if present
#     if 'approval_status' in df.columns:
#         X = df.drop(columns=['approval_status'])
#     else:
#         X = df.copy()

#     print("[INFO] Creating SHAP explainer (may take time)...")
#     explainer = shap.Explainer(model, X)

#     # Disable strict additivity check to avoid log-odds error
#     shap_values = explainer(X, check_additivity=False)

#     print("[INFO] Calculating mean absolute SHAP values...")
#     mean_abs_shap = pd.DataFrame({
#         "feature": X.columns,
#         "mean_abs_shap": abs(shap_values.values).mean(axis=0)
#     }).sort_values(by="mean_abs_shap", ascending=False)

#     models_dir = "models"
#     os.makedirs(models_dir, exist_ok=True)

#     output_path = os.path.join(models_dir, "shap_global.pkl")
#     joblib.dump(mean_abs_shap, output_path)

#     print(f"[SUCCESS] SHAP global values saved to {output_path}")

# if __name__ == "__main__":
#     generate_shap_file()



import shap
import pandas as pd
import joblib
import os

from app.ml.model_loader import get_gb_model, get_dice_dataframe

def generate_shap_file():
    print("[INFO] Loading model and data...")
    model = get_gb_model()
    df = get_dice_dataframe()

    if 'approval_status' in df.columns:
        X = df.drop(columns=['approval_status'])
    else:
        X = df.copy()

    print("[INFO] Creating SHAP explainer (may take time)...")
    explainer = shap.Explainer(model, X)

    shap_values = explainer(X, check_additivity=False)

    print("[INFO] Calculating SHAP statistics...")

    # Compute both signed and absolute SHAP means
    mean_shap_df = pd.DataFrame({
        "feature": X.columns,
        "mean_shap": shap_values.values.mean(axis=0),
        "mean_abs_shap": abs(shap_values.values).mean(axis=0)
    }).sort_values(by="mean_abs_shap", ascending=False)

    models_dir = "models"
    os.makedirs(models_dir, exist_ok=True)

    output_path = os.path.join(models_dir, "shap_global.pkl")
    joblib.dump(mean_shap_df, output_path)

    print(f"[SUCCESS] SHAP global values (signed + abs) saved to {output_path}")

if __name__ == "__main__":
    generate_shap_file()