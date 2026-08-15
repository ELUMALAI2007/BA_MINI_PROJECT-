import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from ml.predict import DealPredictor

def test_deal_predictor_inference():
    predictor = DealPredictor()
    sample_deal = {
        "industry": "Technology",
        "company_size": "Enterprise (1000+)",
        "region": "North America",
        "lead_source": "Inbound Website",
        "sales_rep": "Sarah Jenkins",
        "product_category": "Cloud Platform",
        "deal_size": 150000.0,
        "discount_percent": 10.0,
        "days_in_pipeline": 30,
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

    result = predictor.predict_deal(sample_deal)

    assert "win_probability" in result
    assert 0.0 <= result["win_probability"] <= 1.0
    assert 0.0 <= result["loss_probability"] <= 1.0
    assert result["prediction"] in ["Won", "Lost"]
    assert len(result["positive_factors"]) >= 0
    assert len(result["negative_factors"]) >= 0
