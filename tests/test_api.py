import os
import sys
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["model_loaded"] is True

def test_summary_endpoint():
    response = client.get("/api/summary")
    assert response.status_code == 200
    data = response.json()
    assert "win_rate" in data
    assert "total_opportunities" in data
    assert data["total_opportunities"] > 0

def test_predict_endpoint_valid():
    payload = {
        "industry": "Technology",
        "company_size": "Enterprise (1000+)",
        "region": "North America",
        "lead_source": "Inbound Website",
        "sales_rep": "Sarah Jenkins",
        "product_category": "Cloud Platform",
        "deal_size": 200000.0,
        "discount_percent": 5.0,
        "days_in_pipeline": 25,
        "number_of_contacts": 6,
        "competitor_involved": False,
        "competitor_name": "None",
        "customer_relationship": "Existing Client",
        "previous_customer": True,
        "decision_maker_engaged": True,
        "proposal_submitted": True,
        "demo_completed": True,
        "follow_up_count": 10,
        "customer_budget": "Budget Approved",
        "urgency_level": "High",
        "contract_length": "24 Months",
        "payment_terms": "Annual Upfront",
        "quarter": "Q3"
    }
    response = client.post("/api/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "win_probability" in data
    assert 0.0 <= data["win_probability"] <= 1.0

def test_predict_endpoint_invalid_deal_size():
    payload = {
        "deal_size": -500.0,  # Invalid negative deal size
        "industry": "Technology"
    }
    response = client.post("/api/predict", json=payload)
    assert response.status_code in [400, 422]
