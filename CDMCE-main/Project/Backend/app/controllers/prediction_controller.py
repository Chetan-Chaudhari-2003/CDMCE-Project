from flask import jsonify, request
import pandas as pd
from app.ml.preprocessing import preprocess_input
from app.ml.preprocessing import postprocess_counterfactuals

from app.ml.predictor import predict_model
from app.ml.counterfactuals import generate_dice_counterfactuals
from app.ml.model_loader import get_dice_dataframe, target_column

from app.ml.shap_local import get_local_shap_explanation

def predict_route():
    try:
        user_input = request.get_json()
        # preprocessed_input = preprocess_input(user_input)
        
        ###########################################################
        # Step 1: Get number of counterfactuals to generate (default = 3)
        num_counterfactuals = user_input.get("num_counterfactuals", 3)
        user_input_cleaned = {k: v for k, v in user_input.items() if k != "num_counterfactuals"}

        # Step 2: Preprocess original input and make prediction
        preprocessed_input = preprocess_input(user_input_cleaned)
        ###########################################################

        prediction_result = predict_model(preprocessed_input)
        
        # Add local SHAP explanation here
        local_shap_result = get_local_shap_explanation(preprocessed_input)
        prediction_result["local_shap"] = local_shap_result
        
        if prediction_result["prediction"] == 0:
            # Convert preprocessed input back into a dictionary format for DiCE
            preprocessed_input_dict = preprocessed_input.to_dict(orient='records')[0]

            # Get the original DataFrame required for DiCE (training data)
            df_dice = get_dice_dataframe()
            
            
            
            validated_counterfactuals = []
            retry_limit = 10
            retries = 0

            while len(validated_counterfactuals) < num_counterfactuals and retries < retry_limit:
                counterfactuals = generate_dice_counterfactuals(df_dice, preprocessed_input_dict, num_counterfactuals)
                counterfactuals = postprocess_counterfactuals(counterfactuals)

                for _, row in counterfactuals.iterrows():
                    cf_input_dict = row.drop(target_column).to_dict()
                    preprocessed_cf = preprocess_input(cf_input_dict)
                    cf_prediction = predict_model(preprocessed_cf)

                    # Validation rule
                    is_valid = (
                        cf_prediction["prediction"] == 1 and
                        (
                            (cf_input_dict["employment_status"] == "Unemployed" and cf_input_dict["years_in_job"] == 0) or
                            (cf_input_dict["years_in_job"] > 0 and cf_input_dict["employment_status"] != "Unemployed")
                        )
                    )

                    if is_valid:
                        if row.to_dict() not in validated_counterfactuals:
                            validated_counterfactuals.append(row.to_dict())

                    if len(validated_counterfactuals) >= num_counterfactuals:
                        break

                retries += 1

            prediction_result["counterfactuals"] = validated_counterfactuals

        return jsonify(prediction_result), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
            


'''
            # Step 5: Generate counterfactuals only if the loan is rejected
            counterfactuals = generate_dice_counterfactuals(df_dice, preprocessed_input_dict, 3)

            # Step 6: Postprocess counterfactuals and add to result
            counterfactuals = postprocess_counterfactuals(counterfactuals)
            
            validated_counterfactuals = []
            for _, row in counterfactuals.iterrows():
                # Remove credit_risk before re-checking
                cf_input_dict = row.drop(target_column).to_dict()

                # Preprocess using your existing function
                preprocessed_cf = preprocess_input(cf_input_dict)

                # Re-run prediction
                cf_prediction = predict_model(preprocessed_cf)

                # Keep only if prediction is 1 (approved)
                if cf_prediction["prediction"] == 1:
                    validated_counterfactuals.append(row.to_dict())

            # prediction_result["counterfactuals"] = counterfactuals.to_dict(orient='records')
            prediction_result["counterfactuals"] = counterfactuals.to_dict(orient='records')
        return jsonify(prediction_result), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500
'''