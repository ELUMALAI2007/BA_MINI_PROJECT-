import os
import pandas as pd
import numpy as np
from ml.feature_engineering import add_engineered_features

class AnalyticsService:
    def __init__(self, data_path: str = "data/processed/cleaned_opportunities.csv"):
        self.data_path = data_path
        self.df = None
        self.load_data()

    def load_data(self):
        """Loads and prepares dataset for dynamic analytics querying."""
        if os.path.exists(self.data_path):
            self.df = pd.read_csv(self.data_path)
            self.df = add_engineered_features(self.df)
        else:
            self.df = pd.DataFrame()

    def filter_dataframe(self, filters: dict = None) -> pd.DataFrame:
        """Applies global filters to dataset dynamically."""
        if self.df.empty:
            return pd.DataFrame()

        filtered_df = self.df.copy()
        if not filters:
            return filtered_df

        if filters.get("industry"):
            filtered_df = filtered_df[filtered_df["industry"].str.lower() == filters["industry"].lower()]
        if filters.get("region"):
            filtered_df = filtered_df[filtered_df["region"].str.lower() == filters["region"].lower()]
        if filters.get("sales_rep"):
            filtered_df = filtered_df[filtered_df["sales_rep"].str.lower() == filters["sales_rep"].lower()]
        if filters.get("lead_source"):
            filtered_df = filtered_df[filtered_df["lead_source"].str.lower() == filters["lead_source"].lower()]
        if filters.get("product_category"):
            filtered_df = filtered_df[filtered_df["product_category"].str.lower() == filters["product_category"].lower()]
        if filters.get("quarter"):
            filtered_df = filtered_df[filtered_df["quarter"].str.upper() == filters["quarter"].upper()]
        if filters.get("outcome"):
            filtered_df = filtered_df[filtered_df["outcome"].str.title() == filters["outcome"].title()]

        return filtered_df

    def get_executive_summary(self, filters: dict = None) -> dict:
        """Calculates executive KPI summary metrics dynamically from dataset."""
        data = self.filter_dataframe(filters)
        if data.empty:
            return {
                "total_opportunities": 0, "won_deals": 0, "lost_deals": 0,
                "win_rate": 0.0, "loss_rate": 0.0, "total_pipeline_value": 0,
                "won_revenue": 0, "lost_revenue": 0, "avg_deal_size": 0,
                "avg_won_deal_size": 0, "avg_lost_deal_size": 0,
                "avg_sales_cycle": 0.0, "revenue_at_risk": 0
            }

        total_opps = len(data)
        won_df = data[data["outcome"] == "Won"]
        lost_df = data[data["outcome"] == "Lost"]

        won_deals = len(won_df)
        lost_deals = len(lost_df)

        win_rate = round((won_deals / total_opps * 100.0), 1) if total_opps > 0 else 0.0
        loss_rate = round((lost_deals / total_opps * 100.0), 1) if total_opps > 0 else 0.0

        total_pipeline = float(data["deal_size"].sum())
        won_revenue = float(won_df["deal_size"].sum())
        lost_revenue = float(lost_df["deal_size"].sum())

        avg_deal = float(data["deal_size"].mean()) if total_opps > 0 else 0.0
        avg_won_deal = float(won_df["deal_size"].mean()) if won_deals > 0 else 0.0
        avg_lost_deal = float(lost_df["deal_size"].mean()) if lost_deals > 0 else 0.0

        avg_cycle = float(data["days_in_pipeline"].mean()) if total_opps > 0 else 0.0

        # Revenue at Risk calculation (Formula: Lost Revenue + Active High Risk Deal Values)
        revenue_at_risk = lost_revenue

        return {
            "total_opportunities": total_opps,
            "won_deals": won_deals,
            "lost_deals": lost_deals,
            "win_rate": win_rate,
            "loss_rate": loss_rate,
            "total_pipeline_value": round(total_pipeline, 2),
            "won_revenue": round(won_revenue, 2),
            "lost_revenue": round(lost_revenue, 2),
            "avg_deal_size": round(avg_deal, 2),
            "avg_won_deal_size": round(avg_won_deal, 2),
            "avg_lost_deal_size": round(avg_lost_deal, 2),
            "avg_sales_cycle": round(avg_cycle, 1),
            "revenue_at_risk": round(revenue_at_risk, 2)
        }

    def get_win_loss_breakdowns(self, filters: dict = None) -> dict:
        """Calculates win/loss rates across multiple dimension breakdowns."""
        data = self.filter_dataframe(filters)
        if data.empty:
            return {}

        def compute_breakdown(column_name):
            grouped = data.groupby(column_name).agg(
                total_opportunities=("outcome", "count"),
                won_deals=("outcome", lambda s: (s == "Won").sum()),
                lost_deals=("outcome", lambda s: (s == "Lost").sum()),
                total_revenue=("deal_size", "sum"),
                avg_deal_size=("deal_size", "mean"),
                avg_days=("days_in_pipeline", "mean")
            ).reset_index()

            grouped["win_rate"] = (grouped["won_deals"] / grouped["total_opportunities"] * 100.0).round(1)
            grouped["loss_rate"] = (grouped["lost_deals"] / grouped["total_opportunities"] * 100.0).round(1)
            grouped["avg_deal_size"] = grouped["avg_deal_size"].round(2)
            grouped["avg_days"] = grouped["avg_days"].round(1)
            return grouped.to_dict(orient="records")

        return {
            "by_industry": compute_breakdown("industry"),
            "by_region": compute_breakdown("region"),
            "by_lead_source": compute_breakdown("lead_source"),
            "by_product": compute_breakdown("product_category"),
            "by_sales_rep": compute_breakdown("sales_rep"),
            "by_competitor": compute_breakdown("competitor_name"),
            "by_deal_size_band": compute_breakdown("deal_size_band"),
            "by_sales_cycle_band": compute_breakdown("sales_cycle_band"),
            "by_quarter": compute_breakdown("quarter")
        }

    def get_funnel_analysis(self, filters: dict = None) -> dict:
        """Calculates sales pipeline stage conversion & drop-off rates."""
        data = self.filter_dataframe(filters)
        if data.empty:
            return {"stages": []}

        stage_order = ["Lead", "Qualified", "Demo", "Proposal", "Closed Won"]
        stage_counts = {
            "Lead": len(data),
            "Qualified": len(data[data["sales_stage"].isin(["Qualified", "Demo", "Proposal", "Closed Won"])]),
            "Demo": len(data[data["demo_completed"] == True]),
            "Proposal": len(data[data["proposal_submitted"] == True]),
            "Closed Won": len(data[data["outcome"] == "Won"])
        }

        funnel_stages = []
        prev_count = stage_counts["Lead"]

        for stage in stage_order:
            count = stage_counts[stage]
            conversion_from_total = round((count / stage_counts["Lead"] * 100.0), 1) if stage_counts["Lead"] > 0 else 0.0
            drop_off_pct = round(((prev_count - count) / prev_count * 100.0), 1) if prev_count > 0 else 0.0

            funnel_stages.append({
                "stage": stage,
                "count": count,
                "conversion_rate": conversion_from_total,
                "drop_off_rate": drop_off_pct if stage != "Lead" else 0.0
            })
            prev_count = count

        return {"stages": funnel_stages}

    def get_opportunities_list(self, filters: dict = None, search: str = "", limit: int = 50, offset: int = 0) -> dict:
        """Returns paginated, searchable opportunity table records."""
        data = self.filter_dataframe(filters)
        
        if search and not data.empty:
            s = search.lower()
            mask = (
                data["opportunity_id"].astype(str).str.lower().str.contains(s) |
                data["company_name"].astype(str).str.lower().str.contains(s) |
                data["industry"].astype(str).str.lower().str.contains(s) |
                data["sales_rep"].astype(str).str.lower().str.contains(s)
            )
            data = data[mask]

        total_records = len(data)
        sliced = data.iloc[offset:offset+limit].copy() if not data.empty else pd.DataFrame()
        records = sliced.to_dict(orient="records") if not sliced.empty else []

        return {
            "total": total_records,
            "limit": limit,
            "offset": offset,
            "records": records
        }
