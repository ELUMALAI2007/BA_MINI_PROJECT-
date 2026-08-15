from fastapi import APIRouter, Query, Depends
from typing import Optional
from backend.services.analytics_service import AnalyticsService
from backend.services.loss_pattern_service import LossPatternService
from backend.services.recommendation_service import RecommendationService

router = APIRouter(tags=["Analytics & Intelligence"])

# Global instances initialized via dependency or direct reference
analytics_service = AnalyticsService()
loss_pattern_service = LossPatternService(analytics_service)
recommendation_service = RecommendationService(analytics_service, loss_pattern_service)

def get_filter_dict(
    industry: Optional[str] = Query(None),
    region: Optional[str] = Query(None),
    sales_rep: Optional[str] = Query(None),
    lead_source: Optional[str] = Query(None),
    product_category: Optional[str] = Query(None),
    quarter: Optional[str] = Query(None),
    outcome: Optional[str] = Query(None)
) -> dict:
    filters = {}
    if industry: filters["industry"] = industry
    if region: filters["region"] = region
    if sales_rep: filters["sales_rep"] = sales_rep
    if lead_source: filters["lead_source"] = lead_source
    if product_category: filters["product_category"] = product_category
    if quarter: filters["quarter"] = quarter
    if outcome: filters["outcome"] = outcome
    return filters

@router.get("/summary")
def get_executive_summary(filters: dict = Depends(get_filter_dict)):
    """Returns top executive KPIs (Win rate, Loss rate, Pipeline value, Won/Lost Revenue, Avg deal size)."""
    return analytics_service.get_executive_summary(filters)

@router.get("/win-loss")
def get_win_loss_breakdowns(filters: dict = Depends(get_filter_dict)):
    """Returns Win-Loss analysis breakdowns by Industry, Region, Sales Rep, Lead Source, Product, Deal Size, Sales Cycle."""
    return analytics_service.get_win_loss_breakdowns(filters)

@router.get("/loss-patterns")
def get_loss_patterns(filters: dict = Depends(get_filter_dict)):
    """Returns dynamic automated loss patterns detected in dataset."""
    return loss_pattern_service.detect_loss_patterns(filters)

@router.get("/funnel")
def get_funnel_analysis(filters: dict = Depends(get_filter_dict)):
    """Returns sales pipeline stage conversion & drop-off rates."""
    return analytics_service.get_funnel_analysis(filters)

@router.get("/recommendations")
def get_recommendations(filters: dict = Depends(get_filter_dict)):
    """Returns top strategic management recommendations ("What Should Management Do?")."""
    return recommendation_service.get_management_recommendations(filters)

@router.get("/opportunities")
def get_opportunities(
    filters: dict = Depends(get_filter_dict),
    search: str = Query("", description="Search term for opportunity ID, company, rep, industry"),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0)
):
    """Returns paginated, filterable, and searchable opportunity table records."""
    return analytics_service.get_opportunities_list(filters, search, limit, offset)
