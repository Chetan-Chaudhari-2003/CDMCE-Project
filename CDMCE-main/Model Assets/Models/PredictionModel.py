import pandas as pd
import dice_ml
import numpy as np
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score, roc_auc_score, accuracy_score, classification_report
import seaborn as sns
import matplotlib.pyplot as plt
from sklearn.model_selection import RandomizedSearchCV
from sklearn.ensemble import GradientBoostingClassifier
import joblib
from scipy.stats import randint
import warnings

pd.set_option('display.max_columns', None)

import seaborn as sns
import warnings
warnings.filterwarnings('ignore')

df = pd.read_csv("df_ad.csv")

target_col = 'approval_status'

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

# Separate features and target
X = df.drop(target_col, axis=1)
y = df[target_col]

##########################################################################################################################

from sklearn.model_selection import RandomizedSearchCV
from sklearn.ensemble import GradientBoostingClassifier
from scipy.stats import randint
import numpy as np

# Define the search space
param_dist_gb = {
    'n_estimators': randint(100, 500),
    'learning_rate': [0.001, 0.01, 0.1, 0.2],
    'max_depth': [3, 5, 10],
    'min_samples_split': randint(2, 20),
    'min_samples_leaf': randint(1, 10),
    'subsample': [0.8, 0.9, 1.0],
    'max_features': ['sqrt', 'log2', None],
}

gb = GradientBoostingClassifier(random_state=42)

random_search_gb = RandomizedSearchCV(
    estimator=gb,
    param_distributions=param_dist_gb,
    n_iter=50,
    scoring='accuracy',
    cv=5,
    random_state=42,
    n_jobs=-1,
    verbose=2
)

random_search_gb.fit(X, y)

# Best estimator
best_gb = random_search_gb.best_estimator_
print("Best Parameters for Gradient Boosting:", random_search_gb.best_params_)


# Split the dataset (if not already done)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

# Train Gradient Boosting with best parameters
gb_model = best_gb
gb_model.fit(X_train, y_train)

# Predict on test set
y_pred_gb = gb_model.predict(X_test)

# Evaluation Metrics for Gradient Boosting
precision_gb = precision_score(y_test, y_pred_gb)
recall_gb = recall_score(y_test, y_pred_gb)
f1_gb = f1_score(y_test, y_pred_gb)
roc_auc_gb = roc_auc_score(y_test, gb_model.predict_proba(X_test)[:, 1])
accuracy_gb = accuracy_score(y_test, y_pred_gb)
class_report_gb = classification_report(y_test, y_pred_gb)

# Confusion Matrix
conf_matrix_gb = confusion_matrix(y_test, y_pred_gb)

# Plotting Confusion Matrix for Gradient Boosting
plt.figure(figsize=(6, 5))
sns.heatmap(conf_matrix_gb, annot=True, fmt='g', cmap='Blues',
            xticklabels=['No Credit Risk', 'Credit Risk'],
            yticklabels=['No Credit Risk', 'Credit Risk'])
plt.title("Gradient Boosting Confusion Matrix")
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.show()

# Output Evaluation Results for Gradient Boosting
print("\nGradient Boosting Evaluation Metrics:")
print(f"Accuracy: {accuracy_gb * 100:.2f}%")
print(f"Precision: {precision_gb:.2f}")
print(f"Recall: {recall_gb:.2f}")
print(f"F1-Score: {f1_gb:.2f}")
print(f"ROC-AUC: {roc_auc_gb:.2f}")

print("\nGradient Boosting Classification Report:")
print(class_report_gb)

######################################################################################################################

joblib.dump(gb_model, "gb_model.pkl")