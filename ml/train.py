import os
import sys
import json
import joblib
import pandas as pd
import numpy as np
from datetime import datetime
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

sys.path.insert(0, os.path.abspath("."))

from backend.utils.preprocessing import clean_b2b_dataset
from ml.preprocessing import build_preprocessor, prepare_X_y, PREDICTION_FEATURES
from ml.evaluate import evaluate_model_performance
from ml.explain import get_global_feature_importance

def train_and_select_best_model(raw_data_path="data/raw/b2b_opportunities.csv", models_dir="models"):
    """
    Executes full ML training pipeline: cleans data, splits train/test, fits preprocessor,
    trains multiple models, selects best performing model based on ROC-AUC, and serializes artifacts.
    """
    print("[1/5] Loading raw data...")
    if not os.path.exists(raw_data_path):
        raise FileNotFoundError(f"Raw data file not found at {raw_data_path}. Run ml/dataset_generator.py first.")

    raw_df = pd.read_csv(raw_data_path)
    
    print("[2/5] Cleaning data and auditing quality...")
    cleaned_df, audit = clean_b2b_dataset(raw_df)
    
    print("[3/5] Preparing feature matrix X and target y...")
    X, y = prepare_X_y(cleaned_df)

    # Train / Test Stratified Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    print("[4/5] Fitting Scikit-Learn preprocessing pipeline...")
    preprocessor = build_preprocessor()
    X_train_trans = preprocessor.fit_transform(X_train)
    X_test_trans = preprocessor.transform(X_test)

    # Candidate Models Dictionary
    models = {
        "Logistic Regression": LogisticRegression(max_iter=1000, random_state=42),
        "Decision Tree": DecisionTreeClassifier(max_depth=6, min_samples_split=10, random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=150, max_depth=8, random_state=42),
        "Gradient Boosting": GradientBoostingClassifier(n_estimators=100, learning_rate=0.08, max_depth=4, random_state=42)
    }

    results = {}
    best_model_name = None
    best_roc_auc = -1.0
    best_model_obj = None

    print("[5/5] Training and evaluating candidate models...")
    for name, model in models.items():
        model.fit(X_train_trans, y_train)
        metrics = evaluate_model_performance(model, X_test_trans, y_test)
        results[name] = metrics
        print(f"   -> {name}: Accuracy={metrics['accuracy']}, F1={metrics['f1_score']}, ROC-AUC={metrics['roc_auc']}")

        if metrics["roc_auc"] > best_roc_auc:
            best_roc_auc = metrics["roc_auc"]
            best_model_name = name
            best_model_obj = model

    print(f"\n[WINNER] Selected best model: '{best_model_name}' with ROC-AUC = {best_roc_auc}")

    # Extract Feature Importances for best model
    top_features = get_global_feature_importance(best_model_obj, preprocessor, top_n=15)

    # Save artifacts
    os.makedirs(models_dir, exist_ok=True)
    best_model_path = os.path.join(models_dir, "best_model.joblib")
    preprocessor_path = os.path.join(models_dir, "preprocessor.joblib")
    metadata_path = os.path.join(models_dir, "model_metadata.json")

    joblib.dump(best_model_obj, best_model_path)
    joblib.dump(preprocessor, preprocessor_path)

    metadata = {
        "selected_model": best_model_name,
        "training_date": datetime.now().isoformat(),
        "training_rows": len(X_train),
        "test_rows": len(X_test),
        "feature_count": len(PREDICTION_FEATURES),
        "prediction_features": PREDICTION_FEATURES,
        "eval_metrics": results[best_model_name],
        "all_candidate_models": {k: {"roc_auc": v["roc_auc"], "f1_score": v["f1_score"], "accuracy": v["accuracy"]} for k, v in results.items()},
        "top_features": top_features,
        "audit_stats": audit
    }

    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=2)

    print(f"[SUCCESS] Model artifacts successfully saved to '{models_dir}/'")
    return best_model_name, results[best_model_name]

if __name__ == "__main__":
    train_and_select_best_model()
