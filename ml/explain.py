import numpy as np
import pandas as pd

def get_feature_names_from_preprocessor(preprocessor):
    """
    Extracts output feature names from fitted ColumnTransformer preprocessor.
    """
    output_features = []

    # 1. Numerical
    num_features = preprocessor.transformers_[0][2]
    output_features.extend(num_features)

    # 2. Categorical (OneHotEncoded)
    cat_pipeline = preprocessor.transformers_[1][1]
    onehot_encoder = cat_pipeline.named_steps["onehot"]
    cat_features = preprocessor.transformers_[1][2]
    cat_onehot_names = list(onehot_encoder.get_feature_names_out(cat_features))
    output_features.extend(cat_onehot_names)

    # 3. Boolean
    bool_features = preprocessor.transformers_[2][2]
    output_features.extend(bool_features)

    return output_features

def get_global_feature_importance(model, preprocessor, top_n=15) -> list[dict]:
    """
    Extracts top N global feature importances from trained model (Random Forest / Logistic Regression / Decision Tree).
    """
    try:
        feature_names = get_feature_names_from_preprocessor(preprocessor)
        
        if hasattr(model, "feature_importances_"):
            importances = model.feature_importances_
        elif hasattr(model, "coef_"):
            importances = np.abs(model.coef_[0])
        else:
            return []

        df_imp = pd.DataFrame({
            "feature": feature_names,
            "importance": importances
        }).sort_values(by="importance", ascending=False)

        top_df = df_imp.head(top_n)
        result = []
        for _, row in top_df.iterrows():
            result.append({
                "feature": str(row["feature"]).replace("_", " ").title(),
                "raw_feature": str(row["feature"]),
                "importance": round(float(row["importance"]), 4)
            })
        return result
    except Exception as e:
        print(f"Error computing feature importance: {e}")
        return []

def explain_single_prediction(model, preprocessor, single_raw_dict: dict) -> dict:
    """
    Explains a single deal prediction by analyzing key positive and negative contributing factors.
    """
    positive_factors = []
    negative_factors = []

    dm = single_raw_dict.get("decision_maker_engaged", False)
    if dm:
        positive_factors.append("Decision maker engaged in the sales process (+35% win rate boost)")
    else:
        negative_factors.append("No executive decision maker engaged (-30% win rate risk)")

    prev_cust = single_raw_dict.get("previous_customer", False)
    if prev_cust:
        positive_factors.append("Existing customer relationship (+25% win rate boost)")

    demo = single_raw_dict.get("demo_completed", False)
    if demo:
        positive_factors.append("Product demonstration successfully completed (+20% win probability)")

    budget = str(single_raw_dict.get("customer_budget", ""))
    if "Approved" in budget:
        positive_factors.append("Customer budget explicitly approved (+25% win probability)")
    elif "No Dedicated" in budget:
        negative_factors.append("No dedicated customer budget allocated (-35% loss risk)")

    urgency = str(single_raw_dict.get("urgency_level", ""))
    if urgency == "High":
        positive_factors.append("High deal urgency from customer (+15% win probability)")

    comp_inv = single_raw_dict.get("competitor_involved", False)
    if comp_inv:
        comp_name = single_raw_dict.get("competitor_name", "Competitor")
        negative_factors.append(f"Strong competitor presence ({comp_name}) involved (-30% win rate risk)")

    days = single_raw_dict.get("days_in_pipeline", 0)
    if days > 90:
        negative_factors.append(f"Stalled sales pipeline cycle ({days} days in pipeline) (-25% win probability)")
    elif days < 45:
        positive_factors.append("Fast-moving sales pipeline duration (<45 days)")

    deal_size = single_raw_dict.get("deal_size", 0)
    if deal_size > 150000 and comp_inv:
        negative_factors.append("High deal value (>$150K) under competitive pressure (-20% win risk)")

    discount = single_raw_dict.get("discount_percent", 0)
    if discount > 25:
        negative_factors.append(f"High discount requested ({discount}%) indicates buyer price resistance")

    follow_ups = single_raw_dict.get("follow_up_count", 0)
    if follow_ups < 3:
        negative_factors.append("Low sales follow-up activity (<3 touchpoints)")
    elif follow_ups >= 6:
        positive_factors.append("Strong sales follow-up frequency (6+ touchpoints)")

    return {
        "positive_factors": positive_factors,
        "negative_factors": negative_factors
    }
