import os
import joblib
import pandas as pd
import numpy as np
from ml.preprocessing import prepare_X_y
from ml.explain import explain_single_prediction

class DealPredictor:
    """
    Inference service for predicting B2B Deal Win Probabilities.
    Loads serialized best model and Scikit-Learn preprocessor.
    """
    def __init__(self, model_path="models/best_model.joblib", preprocessor_path="models/preprocessor.joblib"):
        if not os.path.exists(model_path) or not os.path.exists(preprocessor_path):
            raise FileNotFoundError("Serialized model or preprocessor artifact missing. Run ml/train.py first.")

        self.model = joblib.load(model_path)
        self.preprocessor = joblib.load(preprocessor_path)

    def predict_deal(self, deal_dict: dict) -> dict:
        """
        Predicts win probability for a single deal dictionary.
        Returns win_probability, loss_probability, prediction string, confidence level, risk category, and key factors.
        """
        df_single = pd.DataFrame([deal_dict])
        X_single, _ = prepare_X_y(df_single)
        X_trans = self.preprocessor.transform(X_single)

        if hasattr(self.model, "predict_proba"):
            probs = self.model.predict_proba(X_trans)[0]
            prob_loss = float(probs[0])
            prob_win = float(probs[1])
        else:
            pred = int(self.model.predict(X_trans)[0])
            prob_win = 1.0 if pred == 1 else 0.0
            prob_loss = 1.0 - prob_win

        win_pct = round(prob_win * 100.0, 1)

        # Risk Classification (Requirement #15, #37)
        if prob_win >= 0.80:
            confidence = "Very High"
            risk_level = "LOW RISK"
            prediction_label = "Closed Won (High Probability)"
        elif prob_win >= 0.60:
            confidence = "High"
            risk_level = "MODERATE RISK"
            prediction_label = "Likely Won"
        elif prob_win >= 0.35:
            confidence = "Medium"
            risk_level = "HIGH RISK"
            prediction_label = "At Risk / Toss-Up"
        else:
            confidence = "High"
            risk_level = "CRITICAL RISK"
            prediction_label = "Closed Lost (High Loss Risk)"

        explanation = explain_single_prediction(self.model, self.preprocessor, deal_dict)

        return {
            "win_probability": round(prob_win, 4),
            "win_percentage": win_pct,
            "loss_probability": round(prob_loss, 4),
            "loss_percentage": round(prob_loss * 100.0, 1),
            "prediction": "Won" if prob_win >= 0.5 else "Lost",
            "prediction_label": prediction_label,
            "confidence_level": confidence,
            "risk_level": risk_level,
            "positive_factors": explanation["positive_factors"],
            "negative_factors": explanation["negative_factors"]
        }

if __name__ == "__main__":
    predictor = DealPredictor()
    sample_deal = {
        "industry": "Technology",
        "company_size": "Enterprise (1000+)",
        "region": "North America",
        "lead_source": "Inbound Website",
        "sales_rep": "Sarah Jenkins",
        "product_category": "Cloud Platform",
        "deal_size": 180000.0,
        "discount_percent": 10.0,
        "days_in_pipeline": 35,
        "number_of_contacts": 5,
        "competitor_involved": False,
        "competitor_name": "None",
        "customer_relationship": "Existing Client",
        "previous_customer": True,
        "decision_maker_engaged": True,
        "proposal_submitted": True,
        "demo_completed": True,
        "follow_up_count": 8,
        "customer_budget": "Budget Approved",
        "urgency_level": "High",
        "contract_length": "24 Months",
        "payment_terms": "Annual Upfront",
        "quarter": "Q3"
    }
    res = predictor.predict_deal(sample_deal)
    print(res)
