import os

class Settings:
    PROJECT_NAME: str = "B2B Win-Loss Analytics & Win Probability Prediction Platform"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"

    BASE_DIR: str = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    
    RAW_DATA_PATH: str = os.path.join(BASE_DIR, "data", "raw", "b2b_opportunities.csv")
    CLEANED_DATA_PATH: str = os.path.join(BASE_DIR, "data", "processed", "cleaned_opportunities.csv")
    
    MODEL_PATH: str = os.path.join(BASE_DIR, "models", "best_model.joblib")
    PREPROCESSOR_PATH: str = os.path.join(BASE_DIR, "models", "preprocessor.joblib")
    METADATA_PATH: str = os.path.join(BASE_DIR, "models", "model_metadata.json")

settings = Settings()
