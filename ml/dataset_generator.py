import numpy as np
import pandas as pd
import os
import random

def generate_b2b_dataset(n_samples=1500, random_state=42, output_path="data/raw/b2b_opportunities.csv"):
    """
    Generates a realistic synthetic dataset for B2B Win-Loss analysis and deal prediction.
    Includes natural variable interactions and realistic data quality flaws (missing values,
    duplicates, outliers, text inconsistencies) to demonstrate robust data cleaning.
    """
    np.random.seed(random_state)
    random.seed(random_state)

    companies = [
        "Acme Corp", "Apex Solutions", "CloudScale Inc", "CyberDynamics", 
        "Global Logistics", "OmniTech Solutions", "Synergy Healthcare", "Horizon Financial", 
        "Apex Manufacturing", "Vanguard Tech", "Pinnacle Group", "NextGen Systems", 
        "BioPharm Global", "Quantum Retail", "EcoEnergy Tech", "Delta Defense Systems", 
        "Titan Heavy Industries", "Premier Financial", "Horizon Biotech", "Summit Media"
    ]

    industries = ["Technology", "Healthcare", "Manufacturing", "Financial Services", "Retail & E-Commerce", "Energy & Utilities", "Telecommunications"]
    company_sizes = ["Enterprise (1000+)", "Mid-Market (250-999)", "SMB (1-249)"]
    regions = ["North America", "Europe", "Asia Pacific", "Latin America"]
    lead_sources = ["Inbound Website", "Outbound Sales", "Partner Referral", "Trade Show", "Content Marketing"]
    sales_reps = ["Sarah Jenkins", "Marcus Vance", "Elena Rostova", "David Kim", "Michael Chang", "Priya Patel", "Alex Thompson", "Rachel Green"]
    product_categories = ["Cloud Platform", "Enterprise CRM", "Cybersecurity Suite", "Data Analytics Engine", "ERP System"]
    competitors = ["CompeteCorp", "RivalTech", "GlobalRival", "AlphaCompetitor"]
    customer_relationships = ["Existing Client", "Past Relationship", "New Logo"]
    budgets = ["Budget Approved", "Pending Approval", "No Dedicated Budget"]
    urgency_levels = ["High", "Medium", "Low"]
    contract_lengths = ["12 Months", "24 Months", "36 Months", "Month-to-Month"]
    payment_terms = ["Net 30", "Net 60", "Annual Upfront", "Quarterly"]
    quarters = ["Q1", "Q2", "Q3", "Q4"]
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    data = []

    for i in range(1, n_samples + 1):
        opp_id = f"OPT-{10000 + i}"
        company = random.choice(companies)
        industry = random.choice(industries)
        company_size = random.choice(company_sizes)
        region = random.choice(regions)
        lead_source = random.choice(lead_sources)
        sales_rep = random.choice(sales_reps)
        product = random.choice(product_categories)

        # Deal size lognormal distribution centered around $120k
        deal_size = round(float(np.random.lognormal(mean=11.6, sigma=0.8)), -2)
        deal_size = max(10000.0, min(1500000.0, deal_size))

        discount = round(float(np.random.beta(a=2, b=8) * 50), 1)
        days_in_pipeline = int(np.random.gamma(shape=3, scale=18))
        days_in_pipeline = max(5, min(240, days_in_pipeline))

        number_of_contacts = random.randint(1, 8)
        competitor_involved = random.random() < 0.45
        competitor_name = random.choice(competitors) if competitor_involved else "None"
        
        customer_rel = random.choice(customer_relationships)
        previous_cust = customer_rel != "New Logo" or (random.random() < 0.2)

        decision_maker_engaged = random.random() < 0.58
        proposal_submitted = random.random() < 0.85
        demo_completed = random.random() < 0.72
        follow_up_count = random.randint(1, 15)

        budget = random.choice(budgets)
        urgency = random.choice(urgency_levels)
        contract_len = random.choice(contract_lengths)
        p_terms = random.choice(payment_terms)
        quarter = random.choice(quarters)
        month = random.choice(months)

        # Real Business Odds Formula for Deal Outcome
        log_odds = 0.1
        if decision_maker_engaged: log_odds += 1.35
        if demo_completed: log_odds += 0.85
        if previous_cust: log_odds += 0.90
        if budget == "Budget Approved": log_odds += 1.10
        elif budget == "No Dedicated Budget": log_odds -= 0.95
        if urgency == "High": log_odds += 0.75
        elif urgency == "Low": log_odds -= 0.60
        
        if competitor_involved: log_odds -= 1.15
        if competitor_involved and deal_size > 150000: log_odds -= 0.80
        if days_in_pipeline > 90: log_odds -= 1.05
        if discount > 30.0: log_odds -= 0.55
        if follow_up_count < 3: log_odds -= 0.70

        # Rep skills effect
        if sales_rep in ["Sarah Jenkins", "Marcus Vance"]: log_odds += 0.40
        elif sales_rep in ["Alex Thompson"]: log_odds -= 0.35

        # Industry nuances
        if industry == "Technology": log_odds += 0.30
        elif industry == "Manufacturing": log_odds -= 0.25

        prob_win = 1.0 / (1.0 + np.exp(-log_odds))
        outcome = "Won" if np.random.random() < prob_win else "Lost"

        # Stages for sales funnel analysis
        if outcome == "Won":
            sales_stage = "Closed Won"
        else:
            stage_choices = ["Closed Lost", "Closed Lost", "Proposal", "Demo", "Qualified"]
            sales_stage = random.choice(stage_choices)

        record = {
            "opportunity_id": opp_id,
            "company_name": company,
            "industry": industry,
            "company_size": company_size,
            "region": region,
            "lead_source": lead_source,
            "sales_rep": sales_rep,
            "product_category": product,
            "deal_size": deal_size,
            "discount_percent": discount,
            "sales_stage": sales_stage,
            "days_in_pipeline": days_in_pipeline,
            "number_of_contacts": number_of_contacts,
            "competitor_involved": competitor_involved,
            "competitor_name": competitor_name,
            "customer_relationship": customer_rel,
            "previous_customer": previous_cust,
            "decision_maker_engaged": decision_maker_engaged,
            "proposal_submitted": proposal_submitted,
            "demo_completed": demo_completed,
            "follow_up_count": follow_up_count,
            "customer_budget": budget,
            "urgency_level": urgency,
            "contract_length": contract_len,
            "payment_terms": p_terms,
            "quarter": quarter,
            "month": month,
            "outcome": outcome
        }
        data.append(record)

    df = pd.DataFrame(data)

    # --- INJECT REALISTIC DATA QUALITY FLAWS ---
    
    # 1. Duplicates (Repeat 30 rows with exact same opportunity_id)
    duplicates = df.iloc[:30].copy()
    df = pd.concat([df, duplicates], ignore_index=True)

    # 2. Text case inconsistencies in categorical features
    for idx in range(0, len(df), 25):
        if idx < len(df):
            df.loc[idx, "industry"] = df.loc[idx, "industry"].upper()
    for idx in range(5, len(df), 35):
        if idx < len(df):
            df.loc[idx, "region"] = df.loc[idx, "region"].lower()

    # 3. Missing values (~3-4% random nulls)
    null_indices_comp = np.random.choice(len(df), size=45, replace=False)
    df.loc[null_indices_comp, "competitor_name"] = np.nan

    null_indices_disc = np.random.choice(len(df), size=35, replace=False)
    df.loc[null_indices_disc, "discount_percent"] = np.nan

    null_indices_days = np.random.choice(len(df), size=25, replace=False)
    df.loc[null_indices_days, "days_in_pipeline"] = np.nan

    # 4. Outliers (10 extreme deal sizes and days in pipeline)
    outlier_indices = np.random.choice(len(df), size=10, replace=False)
    df.loc[outlier_indices[:5], "deal_size"] = df.loc[outlier_indices[:5], "deal_size"] * 4.5
    df.loc[outlier_indices[5:], "days_in_pipeline"] = 450.0

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    df.to_csv(output_path, index=False)
    print(f"[SUCCESS] Generated synthetic dataset with {len(df)} rows at '{output_path}'")
    return df

if __name__ == "__main__":
    generate_b2b_dataset()
