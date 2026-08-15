from typing import Dict, Any, List

ALLOWED_INDUSTRIES = ["Technology", "Healthcare", "Manufacturing", "Financial Services", "Retail & E-Commerce", "Energy & Utilities", "Telecommunications"]
ALLOWED_REGIONS = ["North America", "Europe", "Asia Pacific", "Latin America"]
ALLOWED_LEAD_SOURCES = ["Inbound Website", "Outbound Sales", "Partner Referral", "Trade Show", "Content Marketing"]
ALLOWED_PRODUCTS = ["Cloud Platform", "Enterprise CRM", "Cybersecurity Suite", "Data Analytics Engine", "ERP System"]
ALLOWED_STAGES = ["Lead", "Qualified", "Demo", "Proposal", "Closed Won", "Closed Lost"]

def validate_prediction_input(payload: Dict[str, Any]) -> tuple[bool, List[str]]:
    """
    Validates a prediction request payload to ensure field values adhere to constraints.
    Returns (is_valid, list_of_error_messages).
    """
    errors = []

    # Deal size validation
    deal_size = payload.get("deal_size")
    if deal_size is None or not isinstance(deal_size, (int, float)) or deal_size <= 0:
        errors.append("deal_size must be a positive number greater than 0.")

    # Discount percent validation
    discount = payload.get("discount_percent")
    if discount is not None and (not isinstance(discount, (int, float)) or discount < 0 or discount > 100):
        errors.append("discount_percent must be between 0 and 100.")

    # Days in pipeline validation
    days = payload.get("days_in_pipeline")
    if days is not None and (not isinstance(days, (int, float)) or days < 0):
        errors.append("days_in_pipeline must be a non-negative integer.")

    # Follow up count validation
    follow_ups = payload.get("follow_up_count")
    if follow_ups is not None and (not isinstance(follow_ups, (int, float)) or follow_ups < 0):
        errors.append("follow_up_count must be a non-negative integer.")

    # Categorical validation (if provided)
    if "industry" in payload and payload["industry"] not in ALLOWED_INDUSTRIES:
        errors.append(f"Invalid industry '{payload['industry']}'. Allowed: {', '.join(ALLOWED_INDUSTRIES)}")

    if "region" in payload and payload["region"] not in ALLOWED_REGIONS:
        errors.append(f"Invalid region '{payload['region']}'. Allowed: {', '.join(ALLOWED_REGIONS)}")

    if "lead_source" in payload and payload["lead_source"] not in ALLOWED_LEAD_SOURCES:
        errors.append(f"Invalid lead_source '{payload['lead_source']}'. Allowed: {', '.join(ALLOWED_LEAD_SOURCES)}")

    if "product_category" in payload and payload["product_category"] not in ALLOWED_PRODUCTS:
        errors.append(f"Invalid product_category '{payload['product_category']}'. Allowed: {', '.join(ALLOWED_PRODUCTS)}")

    return len(errors) == 0, errors
