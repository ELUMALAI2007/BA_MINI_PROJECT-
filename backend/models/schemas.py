from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class OpportunityPredictionRequest(BaseModel):
    industry: str = Field(default="Technology", description="Customer Industry")
    company_size: str = Field(default="Enterprise (1000+)", description="Company Size Band")
    region: str = Field(default="North America", description="Geographic Region")
    lead_source: str = Field(default="Inbound Website", description="Source of Lead")
    sales_rep: str = Field(default="Sarah Jenkins", description="Assigned Sales Rep")
    product_category: str = Field(default="Cloud Platform", description="Product Suite")
    deal_size: float = Field(default=150000.0, gt=0, description="Deal monetary size")
    discount_percent: float = Field(default=10.0, ge=0, le=100, description="Discount percent requested")
    days_in_pipeline: int = Field(default=45, ge=0, description="Days opportunity remained active")
    number_of_contacts: int = Field(default=4, ge=1, description="Number of contacts engaged")
    competitor_involved: bool = Field(default=False, description="Is competitor involved")
    competitor_name: str = Field(default="None", description="Competitor company name")
    customer_relationship: str = Field(default="Existing Client", description="Relationship status")
    previous_customer: bool = Field(default=True, description="Is previous customer")
    decision_maker_engaged: bool = Field(default=True, description="Decision maker engaged")
    proposal_submitted: bool = Field(default=True, description="Proposal submitted")
    demo_completed: bool = Field(default=True, description="Product demo completed")
    follow_up_count: int = Field(default=6, ge=0, description="Number of follow-up touchpoints")
    customer_budget: str = Field(default="Budget Approved", description="Customer budget status")
    urgency_level: str = Field(default="High", description="Deal urgency")
    contract_length: str = Field(default="24 Months", description="Contract duration")
    payment_terms: str = Field(default="Annual Upfront", description="Payment terms")
    quarter: str = Field(default="Q3", description="Fiscal Quarter")

class OpportunityPredictionResponse(BaseModel):
    win_probability: float
    win_percentage: float
    loss_probability: float
    loss_percentage: float
    prediction: str
    prediction_label: str
    confidence_level: str
    risk_level: str
    positive_factors: List[str]
    negative_factors: List[str]

class FilterParams(BaseModel):
    industry: Optional[str] = None
    region: Optional[str] = None
    sales_rep: Optional[str] = None
    lead_source: Optional[str] = None
    product_category: Optional[str] = None
    quarter: Optional[str] = None
    outcome: Optional[str] = None
