import os
import io
import pandas as pd
from fastapi import APIRouter, UploadFile, File, HTTPException
from backend.utils.preprocessing import clean_b2b_dataset
from backend.config import settings
from backend.api.routes_analytics import analytics_service

router = APIRouter(tags=["Data Operations & System Health"])

@router.get("/health")
def health_check():
    """System health check endpoint."""
    model_exists = os.path.exists(settings.MODEL_PATH)
    data_exists = os.path.exists(settings.CLEANED_DATA_PATH)
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "model_loaded": model_exists,
        "dataset_ready": data_exists
    }

@router.get("/data-quality")
def get_data_quality_audit():
    """Returns dataset health diagnostic audit stats (raw rows, clean rows, duplicates removed, missing filled, outliers capped)."""
    raw_path = settings.RAW_DATA_PATH
    if not os.path.exists(raw_path):
        raise HTTPException(status_code=404, detail="Raw dataset not found.")

    raw_df = pd.read_csv(raw_path)
    _, audit = clean_b2b_dataset(raw_df, output_path=None)
    return audit

@router.post("/upload")
async def upload_custom_dataset(file: UploadFile = File(...)):
    """
    Uploads custom B2B CSV dataset, validates columns, cleans data, saves to processed data directory,
    and refreshes runtime analytics service data.
    """
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files (.csv) are accepted.")

    try:
        contents = await file.read()
        df_uploaded = pd.read_csv(io.BytesIO(contents))

        # Basic column checks
        required_minimal = ["opportunity_id", "industry", "deal_size", "outcome"]
        missing_cols = [c for c in required_minimal if c not in df_uploaded.columns]
        if missing_cols:
            raise HTTPException(
                status_code=400,
                detail=f"CSV missing mandatory columns: {', '.join(missing_cols)}. Minimum required: {', '.join(required_minimal)}"
            )

        # Save uploaded raw file
        df_uploaded.to_csv(settings.RAW_DATA_PATH, index=False)

        # Clean and save
        cleaned_df, audit = clean_b2b_dataset(df_uploaded, output_path=settings.CLEANED_DATA_PATH)

        # Refresh analytics service dataset in memory
        analytics_service.load_data()

        return {
            "message": "CSV dataset successfully uploaded, validated, cleaned, and integrated.",
            "filename": file.filename,
            "audit": audit
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process uploaded CSV: {str(e)}")
