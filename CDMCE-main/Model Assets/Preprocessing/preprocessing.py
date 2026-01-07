import pandas as pd
import dice_ml
import numpy as np

import seaborn as sns
import warnings
warnings.filterwarnings('ignore')

pd.set_option('display.max_columns', None)

df = pd.read_csv("Dataset001.csv")

cols_to_convert = [
    'credit_score', 'monthly_income', 'loan_amount_requested', 'loan_duration_months',
    'savings_amount', 'co_applicant_income', 'existing_debts', 'years_in_job',
    'num_recent_enquiries_last_6_months', 'age'
]

# Apply rounding and convert to int
df[cols_to_convert] = df[cols_to_convert].round().astype(int)

df['collateral_provided'] = df['collateral_provided'].fillna('Nothing')
df['collateral_provided'] = df['collateral_provided'].apply(lambda x: 'Nothing' if x == "None" else x)

numeric_df = df.select_dtypes(include=['number'])

df = df.drop(['risk_value'], axis=1)

#########################################################################################################

df_processed = df.copy()

target_col = 'approval_status'

categorical_cols = df_processed.select_dtypes(include='object').columns.tolist()
numerical_cols = df_processed.select_dtypes(include=np.number).columns.tolist()
immutable_features = ['gender']
categorical_cols.remove(target_col)

df_processed['approval_status'] = df_processed['approval_status'].map({'Approved': 1, 'Rejected': 0}).astype(int)

###################################################################################################################

from sklearn.preprocessing import LabelEncoder

label_encoders = {}
for col in categorical_cols:
    le = LabelEncoder()
    df_processed[col] = le.fit_transform(df_processed[col])
    label_encoders[col] = le

###################################################################################################################

df_ad = df_processed.copy()

numerical_cols_ad = numerical_cols.copy()
numerical_cols_ad.remove('DTI')
categorical_cols_ad = categorical_cols.copy()
immutable_features_ad = immutable_features.copy()

from sklearn.preprocessing import MinMaxScaler

scaler = MinMaxScaler()

df_ad[numerical_cols_ad] = scaler.fit_transform(df_ad[numerical_cols_ad])

###################################################################################################################

import matplotlib.pyplot as plt

class_distribution = df_processed[target_col].value_counts()

from imblearn.over_sampling import SMOTE

X = df_ad.drop(columns=[target_col])
y = df_ad[target_col]

smote = SMOTE(random_state=42)
X_resampled, y_resampled = smote.fit_resample(X, y)

resampled_class_distribution = y_resampled.value_counts()

df_ad = pd.concat([pd.DataFrame(X_resampled, columns=X.columns),
                   pd.Series(y_resampled, name=target_col)], axis=1)

##################################################################################################################

import joblib

joblib.dump(scaler, 'scaler.pkl')
joblib.dump(label_encoders, 'label_encoders.pkl')
features = X.columns.tolist()
joblib.dump(features, 'features.pkl')

df.to_csv('df.csv', index=False)
df_processed.to_csv('df_processed.csv', index=False)
df_ad.to_csv('df_ad.csv', index=False)
