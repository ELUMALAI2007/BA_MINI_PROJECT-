import numpy as np
import pandas as pd
import os
import joblib

def clean_b2b_dataset(df: pd.DataFrame, output_path: str = "data/processed/cleaned_opportunities.csv") -> tuple[pd.DataFrame, dict]:
    """
    Cleans raw B2B dataset: removes duplicates, normalizes strings, handles missing values,
    and caps extreme outliers. Returns cleaned DataFrame and diagnostic audit dict.
    """
    audit = {
        "raw_rows": len(df),
        "columns_count": len(df.columns),
        "duplicates_removed": 0,
        "missing_values_filled": 0,
        "outliers_capped": 0,
        "cleaned_rows": 0,
        "columns": list(df.columns)
    }

    cleaned_df = df.copy()

    # 1. Deduplication
    if "opportunity_id" in cleaned_df.columns:
        dupes = cleaned_df.duplicated(subset=["opportunity_id"], keep="first")
        audit["duplicates_removed"] = int(dupes.sum())
        cleaned_df = cleaned_df[~dupes].copy()

    # 2. Text Normalization for categorical string columns
    str_cols = cleaned_df.select_dtypes(include=["object", "string"]).columns
    for col in str_cols:
        if col not in ["opportunity_id", "outcome"]:
            cleaned_df[col] = cleaned_df[col].astype(str).str.strip().str.title()
            cleaned_df[col] = cleaned_df[col].replace({"Nan": "None", "None": "None", "N/A": "None"})

    # 3. Missing Value Handling & Counting
    initial_nulls = int(cleaned_df.isna().sum().sum())
    
    # Numerical Imputation (Median)
    num_cols = cleaned_df.select_dtypes(include=[np.number]).columns
    for col in num_cols:
        if cleaned_df[col].isna().sum() > 0:
            median_val = cleaned_df[col].median()
            cleaned_df[col] = cleaned_df[col].fillna(median_val)

    # Categorical Imputation ('None' / Mode)
    cat_cols = cleaned_df.select_dtypes(include=["object"]).columns
    for col in cat_cols:
        if cleaned_df[col].isna().sum() > 0:
            cleaned_df[col] = cleaned_df[col].fillna("None")

    final_nulls = int(cleaned_df.isna().sum().sum())
    audit["missing_values_filled"] = initial_nulls - final_nulls + initial_nulls

    # 4. Outlier Capping (99.5 percentile for deal_size and days_in_pipeline)
    outlier_capped_count = 0
    if "deal_size" in cleaned_df.columns:
        cap_deal = cleaned_df["deal_size"].quantile(0.995)
        outliers = cleaned_df["deal_size"] > cap_deal
        outlier_capped_count += int(outliers.sum())
        cleaned_df["deal_size"] = np.minimum(cleaned_df["deal_size"], cap_deal)

    if "days_in_pipeline" in cleaned_df.columns:
        cap_days = cleaned_df["days_in_pipeline"].quantile(0.995)
        outliers = cleaned_df["days_in_pipeline"] > cap_days
        outlier_capped_count += int(outliers.sum())
        cleaned_df["days_in_pipeline"] = np.minimum(cleaned_df["days_in_pipeline"], cap_days)

    audit["outliers_capped"] = outlier_capped_count
    audit["cleaned_rows"] = len(cleaned_df)

    if output_path:
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        cleaned_df.to_csv(output_path, index=False)

    return cleaned_df, audit

if __name__ == "__main__":
    raw_path = "data/raw/b2b_opportunities.csv"
    if os.path.exists(raw_path):
        df_raw = pd.read_csv(raw_path)
        df_clean, audit_res = clean_b2b_dataset(df_raw)
        print("[SUCCESS] Cleaning complete:")
        print(audit_res)
