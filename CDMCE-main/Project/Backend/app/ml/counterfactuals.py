import pandas as pd
import dice_ml
from dice_ml import Dice
from app.ml.model_loader import get_gb_model, get_feature_list
from app.ml.model_loader import categorical_cols, numerical_cols, immutable_features, target_column

permitted_range = {
    'credit_score': [0.0, 1.0],
    'DTI': [0.0, 1.0],
    'monthly_income': [0.0, 1.0],
    'loan_amount_requested': [0.0, 1.0],
    'loan_duration_months': [0.0, 1.0],
    'savings_amount': [0.0, 1.0],
    'co_applicant_income': [0.0, 1.0],
    'existing_debts': [0.0, 1.0],
    'years_in_job': [0.0, 1.0],
    'num_recent_enquiries_last_6_months': [0.0, 1.0],
    'age': [0.0, 1.0]
}


def generate_dice_counterfactuals(df_dice, rejected_instance_dict ,num_Counterfactuals):
    feature_columns = get_feature_list()
    gb_model = get_gb_model()

    # Prepare data for DiCE
    data_dice = dice_ml.Data(
        dataframe=df_dice,
        continuous_features=numerical_cols,
        categorical_features=categorical_cols,
        outcome_name=target_column
    )

    # Wrap model
    model_dice = dice_ml.Model(model=gb_model, backend="sklearn")
    dice_exp = Dice(data_dice, model_dice)

    # Convert rejected input to DataFrame
    query_instance_df = pd.DataFrame([rejected_instance_dict])

    # Define features to vary (excluding immutable ones)
    features_to_vary = [col for col in feature_columns if col not in immutable_features]

    # Generate counterfactuals
    counterfactuals = dice_exp.generate_counterfactuals(
        query_instances=query_instance_df,
        total_CFs=num_Counterfactuals,
        desired_class="opposite",
        features_to_vary=features_to_vary,
        permitted_range=permitted_range
    )
    
    # ✅ Extract the counterfactuals directly
    if counterfactuals.cf_examples_list and counterfactuals.cf_examples_list[0].final_cfs_df is not None:
        counterfactuals_df = counterfactuals.cf_examples_list[0].final_cfs_df
        # print("Counterfactuals DataFrame:\n", counterfactuals_df)
    else:
        # print("Failed to extract counterfactuals from cf_examples_list.")
        counterfactuals_df = pd.DataFrame()

    return counterfactuals_df