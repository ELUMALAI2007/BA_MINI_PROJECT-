import pandas as pd
import numpy as np

def add_engineered_features(df: pd.DataFrame) -> pd.DataFrame:
    """
    Applies feature engineering transformation to raw/cleaned B2B dataframe.
    Creates deal size bands, sales cycle duration bands, and interaction features.
    """
    data = df.copy()

    # 1. Deal Size Bands
    if "deal_size" in data.columns:
        bins = [0, 25000, 75000, 150000, 500000, np.inf]
        labels = ["< $25K", "$25K-$75K", "$75K-$150K", "$150K-$500K", "> $500K"]
        data["deal_size_band"] = pd.cut(data["deal_size"], bins=bins, labels=labels).astype(str)

    # 2. Sales Cycle Bands
    if "days_in_pipeline" in data.columns:
        bins_cycle = [-1, 30, 60, 90, 180, np.inf]
        labels_cycle = ["0-30 Days", "31-60 Days", "61-90 Days", "91-180 Days", "> 180 Days"]
        data["sales_cycle_band"] = pd.cut(data["days_in_pipeline"], bins=bins_cycle, labels=labels_cycle).astype(str)

    # 3. High Risk Combo Flag (Large deal + Competitor involved)
    if "deal_size" in data.columns and "competitor_involved" in data.columns:
        data["is_large_deal_with_competitor"] = (data["deal_size"] > 100000) & (data["competitor_involved"] == True)

    # 4. Engagement Score
    dm_engaged = data["decision_maker_engaged"].astype(int) if "decision_maker_engaged" in data.columns else 0
    demo_done = data["demo_completed"].astype(int) if "demo_completed" in data.columns else 0
    prop_sub = data["proposal_submitted"].astype(int) if "proposal_submitted" in data.columns else 0
    data["engagement_score"] = dm_engaged + demo_done + prop_sub

    return data
