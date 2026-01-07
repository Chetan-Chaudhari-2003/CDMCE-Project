from app.ml.model_loader import get_gb_model
import pandas as pd

def predict_model(preprocessed_input):
    model = get_gb_model()

    # Get prediction and probability
    predicted_class = model.predict(preprocessed_input)[0]
    prediction_proba = model.predict_proba(preprocessed_input)[0][predicted_class]

    return {
        "prediction": int(predicted_class),
        "confidence": float(prediction_proba)
    }