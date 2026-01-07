import joblib
import os
import pandas as pd

MODELS_PATH = 'models'

_model_cache = {}

def load_model(file_name):
    if file_name not in _model_cache:
        full_path = os.path.join(MODELS_PATH, file_name)
        _model_cache[file_name] = joblib.load(full_path)
    return _model_cache[file_name]

def get_label_encoders():
    return load_model('label_encoders.pkl')

def get_scaler():
    return load_model('scaler.pkl')

def get_feature_list():
    return load_model('features.pkl')

def get_gb_model():  # You will use this later
    return load_model('gb_model.pkl')

def get_global_shap_df():
    return load_model('shap_global.pkl')

def get_dice_dataframe():
    df_path = os.path.join(MODELS_PATH, 'df_ad.csv')
    return pd.read_csv(df_path)


# Categorical columns used for AD
categorical_cols = [
    'collateral_provided',
    'employment_status',
    'loan_purpose',
    'credit_card_user',
    'city_tier',
    'residence_type',
    'educational_status',
    'marital_status',
    'gender'
]

# Numerical columns used for AD
numerical_cols = [
    'credit_score',
    'DTI',
    'monthly_income',
    'loan_amount_requested',
    'loan_duration_months',
    'savings_amount',
    'co_applicant_income',
    'existing_debts',
    'years_in_job',
    'num_recent_enquiries_last_6_months',
    'age'
]

# Immutable features for AD
immutable_features = ['gender']

numerical_cols_ad = numerical_cols.copy()
numerical_cols_ad.remove('DTI')
categorical_cols_ad = categorical_cols.copy()
immutable_features_ad = immutable_features.copy()

target_column = 'approval_status'