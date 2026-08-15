import pandas as pd
import numpy as np

class LossPatternService:
    """
    Automated Loss Pattern Intelligence Engine.
    Discovers multi-variate high-loss combinations dynamically from data.
    """
    def __init__(self, analytics_service):
        self.analytics_service = analytics_service

    def detect_loss_patterns(self, filters: dict = None) -> list[dict]:
        df = self.analytics_service.filter_dataframe(filters)
        if df.empty or len(df) < 20:
            return []

        baseline_loss_rate = (df["outcome"] == "Lost").mean() * 100.0
        total_df_size = len(df)

        candidate_patterns = []

        # 1. Pattern: Competitor + Large Deal Value
        mask1 = (df["competitor_involved"] == True) & (df["deal_size"] > 100000)
        sub1 = df[mask1]
        if len(sub1) >= 10:
            loss_rate1 = (sub1["outcome"] == "Lost").mean() * 100.0
            if loss_rate1 > baseline_loss_rate + 10:
                candidate_patterns.append({
                    "id": "pattern-01",
                    "title": "High Value Deals Under Competitive Pressure",
                    "pattern": "Deals above $100K involving a key competitor experience severe loss rates.",
                    "condition": "Competitor Involved = True & Deal Size > $100,000",
                    "opportunities_count": len(sub1),
                    "lost_count": int((sub1["outcome"] == "Lost").sum()),
                    "loss_rate": round(loss_rate1, 1),
                    "baseline_loss_rate": round(baseline_loss_rate, 1),
                    "avg_deal_size": round(float(sub1["deal_size"].mean()), 2),
                    "business_implication": "Sales teams struggle to justify premium pricing when competing directly against established competitors on six-figure opportunities.",
                    "recommendation": "Require executive sponsor participation and competitive battlecards early in the sales cycle for deals >$100K with competitor presence."
                })

        # 2. Pattern: Long Pipeline + No Decision Maker Engagement
        mask2 = (df["days_in_pipeline"] > 90) & (df["decision_maker_engaged"] == False)
        sub2 = df[mask2]
        if len(sub2) >= 10:
            loss_rate2 = (sub2["outcome"] == "Lost").mean() * 100.0
            if loss_rate2 > baseline_loss_rate + 10:
                candidate_patterns.append({
                    "id": "pattern-02",
                    "title": "Stalled Deals Without Executive Stakeholders",
                    "pattern": "Opportunities stalling in pipeline for over 90 days without decision-maker engagement consistently fail.",
                    "condition": "Days in Pipeline > 90 & Decision Maker Engaged = False",
                    "opportunities_count": len(sub2),
                    "lost_count": int((sub2["outcome"] == "Lost").sum()),
                    "loss_rate": round(loss_rate2, 1),
                    "baseline_loss_rate": round(baseline_loss_rate, 1),
                    "avg_deal_size": round(float(sub2["deal_size"].mean()), 2),
                    "business_implication": "Sales reps waste time nurturing deals with mid-level champions who lack buying authorization.",
                    "recommendation": "Enforce a strict 60-day rule: If no C-level or VP decision maker is engaged by day 60, re-qualify or deprioritize opportunity."
                })

        # 3. Pattern: Unapproved Budget + High Discounting
        mask3 = (df["customer_budget"] == "No Dedicated Budget") & (df["discount_percent"] > 20)
        sub3 = df[mask3]
        if len(sub3) >= 8:
            loss_rate3 = (sub3["outcome"] == "Lost").mean() * 100.0
            if loss_rate3 > baseline_loss_rate + 10:
                candidate_patterns.append({
                    "id": "pattern-03",
                    "title": "Discounting Unfunded Customer Initiatives",
                    "pattern": "Heavy discounting (>20%) offered to prospects without dedicated budgets yields high loss rates.",
                    "condition": "Budget = No Dedicated Budget & Discount > 20%",
                    "opportunities_count": len(sub3),
                    "lost_count": int((sub3["outcome"] == "Lost").sum()),
                    "loss_rate": round(loss_rate3, 1),
                    "baseline_loss_rate": round(baseline_loss_rate, 1),
                    "avg_deal_size": round(float(sub3["deal_size"].mean()), 2),
                    "business_implication": "Offering price concessions to prospects without budget does not create urgency; it signals desperation and erodes margins.",
                    "recommendation": "Mandate budget confirmation before granting discounts greater than 15%."
                })

        # 4. Pattern: Low Follow-up Activity + Low Urgency
        mask4 = (df["follow_up_count"] < 4) & (df["urgency_level"] == "Low")
        sub4 = df[mask4]
        if len(sub4) >= 8:
            loss_rate4 = (sub4["outcome"] == "Lost").mean() * 100.0
            if loss_rate4 > baseline_loss_rate + 10:
                candidate_patterns.append({
                    "id": "pattern-04",
                    "title": "Passive Engagement on Low-Urgency Prospects",
                    "pattern": "Low urgency opportunities receiving fewer than 4 follow-ups experience high drop-off rates.",
                    "condition": "Follow-up Count < 4 & Urgency = Low",
                    "opportunities_count": len(sub4),
                    "lost_count": int((sub4["outcome"] == "Lost").sum()),
                    "loss_rate": round(loss_rate4, 1),
                    "baseline_loss_rate": round(baseline_loss_rate, 1),
                    "avg_deal_size": round(float(sub4["deal_size"].mean()), 2),
                    "business_implication": "Low urgency prospects require structured automated cadence rather than infrequent manual touchpoints.",
                    "recommendation": "Enroll low-urgency prospects into automated marketing nurture workflows to maintain engagement without consuming rep bandwidth."
                })

        # 5. Pattern: Industry / Product Mismatch
        mask5 = (df["industry"] == "Manufacturing") & (df["product_category"] == "ERP System")
        sub5 = df[mask5]
        if len(sub5) >= 5:
            loss_rate5 = (sub5["outcome"] == "Lost").mean() * 100.0
            if loss_rate5 > baseline_loss_rate + 8:
                candidate_patterns.append({
                    "id": "pattern-05",
                    "title": "Manufacturing ERP Conversion Friction",
                    "pattern": "Manufacturing clients evaluating ERP Systems show higher friction and lower win rates.",
                    "condition": "Industry = Manufacturing & Product = ERP System",
                    "opportunities_count": len(sub5),
                    "lost_count": int((sub5["outcome"] == "Lost").sum()),
                    "loss_rate": round(loss_rate5, 1),
                    "baseline_loss_rate": round(baseline_loss_rate, 1),
                    "avg_deal_size": round(float(sub5["deal_size"].mean()), 2),
                    "business_implication": "Manufacturing firms require specialized vertical compliance and shop-floor integration proofs.",
                    "recommendation": "Develop tailored manufacturing ERP demo environments and pre-packaged implementation templates."
                })

        # Sort patterns by highest loss rate impact
        candidate_patterns.sort(key=lambda x: x["loss_rate"], reverse=True)
        return candidate_patterns
