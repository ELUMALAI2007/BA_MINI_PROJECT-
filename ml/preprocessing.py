import pandas as pd
import numpy as np
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline

PREDICTION_FEATURES = [
    "industry", "company_size", "region", "lead_source", "sales_rep",
    "product_category", "deal_size", "discount_percent", "days_in_pipeline",
    "number_of_contacts", "competitor_involved", "competitor_name",
    "customer_relationship", "previous_customer", "decision_maker_engaged",
    "proposal_submitted", "demo_completed", "follow_up_count",
    "customer_budget", "urgency_level", "contract_length", "payment_terms",
    "quarter"
]

NUMERICAL_FEATURES = [
    "deal_size", "discount_percent", "days_in_pipeline",
    "number_of_contacts", "follow_up_count"
]

CATEGORICAL_FEATURES = [
    "industry", "company_size", "region", "lead_source", "sales_rep",
    "product_category", "competitor_name", "customer_relationship",
    "customer_budget", "urgency_level", "contract_length", "payment_terms",
    "quarter"
]

BOOLEAN_FEATURES = [
    "competitor_involved", "previous_customer", "decision_maker_engaged",
    "proposal_submitted", "demo_completed"
]

# Explicitly documented features excluded to PREVENT DATA LEAKAGE
LEAKAGE_EXCLUDED_FEATURES = [
    "opportunity_id",    # Identifier only
    "company_name",      # High cardinality identifier
    "sales_stage",       # Directly tied to final closed stage state
    "month",             # Redundant with quarter
    "outcome"            # Target variable
]

def build_preprocessor() -> ColumnTransformer:
    """
    Constructs a Scikit-Learn ColumnTransformer pipeline for numerical, categorical,
    and boolean features.
    """
    num_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ])

    cat_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="constant", fill_value="None")),
        ("onehot", OneHotEncoder(handle_unknown="ignore", sparse_output=False))
    ])

    bool_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
    ])

    preprocessor = ColumnTransformer(
        transformers=[
            ("num", num_pipeline, NUMERICAL_FEATURES),
            ("cat", cat_pipeline, CATEGORICAL_FEATURES),
            ("bool", bool_pipeline, BOOLEAN_FEATURES)
        ],
        remainder="drop"
    )

    return preprocessor

def prepare_X_y(df: pd.DataFrame):
    """
    Extracts feature matrix X and target array y from dataframe.
    Converts outcome string 'Won' -> 1, 'Lost' -> 0.
    """
    # Ensure all required prediction features exist
    X = df.copy()
    
    # Target conversion
    if "outcome" in X.columns:
        y = (X["outcome"].astype(str).str.title() == "Won").astype(int).values
    else:
        y = None

    # Keep only pre-defined prediction features
    X_features = X[PREDICTION_FEATURES].copy()

    # Convert booleans to int 0/1
    for col in BOOLEAN_FEATURES:
        if col in X_features.columns:
            X_features[col] = X_features[col].astype(bool).astype(int)

    return X_features, y
