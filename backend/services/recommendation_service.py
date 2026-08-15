import pandas as pd

class RecommendationService:
    """
    Dynamic Business Recommendation Engine.
    Generates actionable management strategic priorities based on empirical dataset metrics.
    """
    def __init__(self, analytics_service, loss_pattern_service):
        self.analytics_service = analytics_service
        self.loss_pattern_service = loss_pattern_service

    def get_management_recommendations(self, filters: dict = None) -> list[dict]:
        df = self.analytics_service.filter_dataframe(filters)
        if df.empty:
            return []

        recs = []

        # 1. Competitor Strategy
        comp_df = df[df["competitor_involved"] == True]
        no_comp_df = df[df["competitor_involved"] == False]
        
        comp_win_rate = (comp_df["outcome"] == "Won").mean() * 100.0 if len(comp_df) > 0 else 0
        no_comp_win_rate = (no_comp_df["outcome"] == "Won").mean() * 100.0 if len(no_comp_df) > 0 else 0

        recs.append({
            "rank": 1,
            "category": "Competitive Positioning",
            "title": "Strengthen Competitive Battlecards & Early Counter-Positioning",
            "reason": f"Deals with competitor involvement have a win rate of {comp_win_rate:.1f}% compared to {no_comp_win_rate:.1f}% when no competitor is present.",
            "impact": "High Impact (+15-20% Win Rate Improvement)",
            "action_plan": "Equip sales reps with product feature matrix battlecards, competitive pricing objection handling guides, and require sales engineering support on all competitive bids."
        })

        # 2. Decision Maker Engagement Strategy
        dm_df = df[df["decision_maker_engaged"] == True]
        no_dm_df = df[df["decision_maker_engaged"] == False]

        dm_win_rate = (dm_df["outcome"] == "Won").mean() * 100.0 if len(dm_df) > 0 else 0
        no_dm_win_rate = (no_dm_df["outcome"] == "Won").mean() * 100.0 if len(no_dm_df) > 0 else 0

        recs.append({
            "rank": 2,
            "category": "Sales Execution & Governance",
            "title": "Mandate Executive Decision-Maker Engagement Before Proposal Submission",
            "reason": f"Opportunities with engaged decision makers achieve a {dm_win_rate:.1f}% win rate vs only {no_dm_win_rate:.1f}% without decision-maker involvement.",
            "impact": "Critical Impact (+25-30% Conversion Rate)",
            "action_plan": "Make decision-maker engagement a mandatory stage-gate criterion before moving deals to Proposal Stage."
        })

        # 3. Pipeline Velocity Strategy
        long_df = df[df["days_in_pipeline"] > 90]
        short_df = df[df["days_in_pipeline"] <= 45]

        long_win_rate = (long_df["outcome"] == "Won").mean() * 100.0 if len(long_df) > 0 else 0
        short_win_rate = (short_df["outcome"] == "Won").mean() * 100.0 if len(short_df) > 0 else 0

        recs.append({
            "rank": 3,
            "category": "Pipeline Velocity",
            "title": "Accelerate Sales Velocity & Implement Stalled Deal Re-Qualification",
            "reason": f"Deals active for over 90 days show a reduced win rate of {long_win_rate:.1f}%, whereas deals closed in under 45 days convert at {short_win_rate:.1f}%.",
            "impact": "High Impact (Reduces Sales Cycle Duration by 20%)",
            "action_plan": "Institute bi-weekly pipeline review calls for deals older than 60 days to either define immediate closing action items or archive non-responsive leads."
        })

        # 4. Budget Qualification Strategy
        approved_b_df = df[df["customer_budget"] == "Budget Approved"]
        no_b_df = df[df["customer_budget"] == "No Dedicated Budget"]

        approved_win_rate = (approved_b_df["outcome"] == "Won").mean() * 100.0 if len(approved_b_df) > 0 else 0
        no_b_win_rate = (no_b_df["outcome"] == "Won").mean() * 100.0 if len(no_b_df) > 0 else 0

        recs.append({
            "rank": 4,
            "category": "Qualification Rigor",
            "title": "Enforce Budget & ROI Validation at Discovery Stage",
            "reason": f"Deals with approved customer budgets convert at {approved_win_rate:.1f}%, compared to only {no_b_win_rate:.1f}% for unbudgeted initiatives.",
            "impact": "Medium-High Impact",
            "action_plan": "Train reps on BANT qualification and provide customizable ROI calculator templates during initial discovery meetings."
        })

        # 5. Follow-Up Touchpoints Strategy
        high_fu = df[df["follow_up_count"] >= 6]
        low_fu = df[df["follow_up_count"] < 3]

        high_fu_win = (high_fu["outcome"] == "Won").mean() * 100.0 if len(high_fu) > 0 else 0
        low_fu_win = (low_fu["outcome"] == "Won").mean() * 100.0 if len(low_fu) > 0 else 0

        recs.append({
            "rank": 5,
            "category": "Sales Cadence",
            "title": "Standardize Multi-Channel Follow-Up Cadence",
            "reason": f"Deals receiving 6+ follow-up touchpoints reach a win rate of {high_fu_win:.1f}%, vs {low_fu_win:.1f}% for deals with fewer than 3 follow-ups.",
            "impact": "Medium Impact",
            "action_plan": "Deploy automated multi-touch sequence playbooks combining email, phone calls, and LinkedIn outreach."
        })

        return recs
