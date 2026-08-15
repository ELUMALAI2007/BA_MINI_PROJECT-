from ml.predict import DealPredictor
from backend.utils.validation import validate_prediction_input

class PredictionService:
    def __init__(self, model_path="models/best_model.joblib", preprocessor_path="models/preprocessor.joblib"):
        self.predictor = None
        self.model_path = model_path
        self.preprocessor_path = preprocessor_path
        self.load_model()

    def load_model(self):
        """Loads serialized ML model artifacts."""
        try:
            self.predictor = DealPredictor(self.model_path, self.preprocessor_path)
        except Exception as e:
            print(f"Warning: Could not initialize DealPredictor: {e}")
            self.predictor = None

    def predict(self, payload: dict) -> dict:
        """
        Validates input payload and predicts deal win probability.
        """
        is_valid, errors = validate_prediction_input(payload)
        if not is_valid:
            raise ValueError("; ".join(errors))

        if not self.predictor:
            self.load_model()
            if not self.predictor:
                raise RuntimeError("ML model pipeline is not trained or loaded. Run ml/train.py first.")

        result = self.predictor.predict_deal(payload)
        return result
