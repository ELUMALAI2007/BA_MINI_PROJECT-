import os
import sys
import pandas as pd
import numpy as np

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.utils.preprocessing import clean_b2b_dataset
from ml.preprocessing import prepare_X_y, build_preprocessor

def test_clean_b2b_dataset():
    raw_data = {
        "opportunity_id": ["OPT-1", "OPT-1", "OPT-2"],
        "industry": ["technology", "technology", "HEALTHCARE"],
        "deal_size": [100000.0, 100000.0, 50000.0],
        "outcome": ["Won", "Won", "Lost"],
        "discount_percent": [10.0, np.nan, 5.0]
    }
    df_raw = pd.DataFrame(raw_data)
    cleaned_df, audit = clean_b2b_dataset(df_raw, output_path=None)

    assert audit["raw_rows"] == 3
    assert audit["cleaned_rows"] == 2
    assert audit["duplicates_removed"] == 1
    assert cleaned_df["industry"].iloc[0] == "Technology"
    assert cleaned_df["discount_percent"].isna().sum() == 0

def test_prepare_X_y():
    data = {
        "industry": ["Technology"],
        "company_size": ["Enterprise (1000+)"],
        "region": ["North America"],
        "lead_source": ["Inbound Website"],
        "sales_rep": ["Sarah Jenkins"],
        "product_category": ["Cloud Platform"],
        "deal_size": [150000.0],
        "discount_percent": [10.0],
        "days_in_pipeline": [45],
        "number_of_contacts": [4],
        "competitor_involved": [False],
        "competitor_name": ["None"],
        "customer_relationship": ["Existing Client"],
        "previous_customer": [True],
        "decision_maker_engaged": [True],
        "proposal_submitted": [True],
        "demo_completed": [True],
        "follow_up_count": [6],
        "customer_budget": ["Budget Approved"],
        "urgency_level": ["High"],
        "contract_length": ["24 Months"],
        "payment_terms": ["Annual Upfront"],
        "quarter": ["Q3"],
        "outcome": ["Won"]
    }
    df = pd.DataFrame(data)
    X, y = prepare_X_y(df)

    assert len(X) == 1
    assert y[0] == 1
    assert "sales_stage" not in X.columns
