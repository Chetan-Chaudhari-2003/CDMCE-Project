import pandas as pd
from app.ml.model_loader import get_label_encoders, get_scaler, get_feature_list, categorical_cols, numerical_cols_ad

# Function to preprocess user input
def preprocess_input(user_input_dict):
    # Convert user input to DataFrame
    input_df = pd.DataFrame([user_input_dict])

    # Load label encoders and scaler
    label_encoders = get_label_encoders()
    scaler = get_scaler()

    # Encode categorical columns using the label encoders
    for col in categorical_cols:
        le = label_encoders[col]
        input_df[col] = le.transform(input_df[col])

    # Scale numerical columns using the pre-trained scaler
    input_df[numerical_cols_ad] = scaler.transform(input_df[numerical_cols_ad])

    # Get feature columns list from the features.pkl file
    feature_columns = get_feature_list()

    # Ensure the columns are in the correct order as expected by the model
    return input_df[feature_columns]



# Function to decode and inverse-transform counterfactuals
def postprocess_counterfactuals(cf_df):
    from app.ml.model_loader import get_label_encoders, get_scaler
    from app.ml.model_loader import categorical_cols, numerical_cols_ad

    # Load label encoders and scaler
    label_encoders = get_label_encoders()
    scaler = get_scaler()

    # Decode categorical columns
    for col in categorical_cols:
        if col in cf_df.columns and col in label_encoders:
            cf_df[col] = cf_df[col].round().astype(int)
            cf_df[col] = label_encoders[col].inverse_transform(cf_df[col])

    # Inverse scale numerical columns
    scale_cols = [col for col in numerical_cols_ad if col in cf_df.columns]
    if scale_cols:
        cf_df[scale_cols] = scaler.inverse_transform(cf_df[scale_cols])
        cf_df[scale_cols] = cf_df[scale_cols].round().astype(int)

    return cf_df