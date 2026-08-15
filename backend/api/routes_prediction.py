import os
import json
from fastapi import APIRouter, HTTPException
from backend.models.schemas import OpportunityPredictionRequest, OpportunityPredictionResponse
from backend.services.prediction_service import PredictionService
from backend.config import settings

router = APIRouter(tags=["ML Prediction & Model Governance"])
prediction_service = PredictionService()

@router.post("/predict", response_model=OpportunityPredictionResponse)
def predict_deal_win_probability(request: OpportunityPredictionRequest):
    """
    Predicts deal win probability, loss probability, risk level, confidence, and positive/negative factor drivers.
    """
    try:
        payload = request.model_dump()
        result = prediction_service.predict(payload)
        return result
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@router.get("/model-metrics")
def get_model_metrics():
    """Returns saved model training evaluation metrics, confusion matrix, and candidate model comparison scores."""
    if not os.path.exists(settings.METADATA_PATH):
        raise HTTPException(status_code=444, detail="Model metadata artifact missing. Train model first.")
    
    with open(settings.METADATA_PATH, "r") as f:
        metadata = json.load(f)
    return metadata

@router.get("/feature-importance")
def get_feature_importance():
    """Returns top global feature importances for the best trained model."""
    if not os.path.exists(settings.METADATA_PATH):
        raise HTTPException(status_code=444, detail="Model metadata artifact missing. Train model first.")
    
    with open(settings.METADATA_PATH, "r") as f:
        metadata = json.load(f)
    return metadata.get("top_features", [])
