# 📖 Data Dictionary

| Field Name | Description | Data Type | Example Values | Preprocessing / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `opportunity_id` | Unique opportunity identifier | String | `OPT-10042` | Deduplicated during cleaning |
| `company_name` | Prospect organization name | String | `Acme Corp` | High cardinality text |
| `industry` | Prospect industry vertical | Categorical | `Technology`, `Healthcare` | Standardized title case |
| `company_size` | Prospect headcount size band | Categorical | `Enterprise (1000+)` | One-Hot Encoded |
| `region` | Geographic region | Categorical | `North America`, `Europe` | One-Hot Encoded |
| `lead_source` | Source channel of opportunity | Categorical | `Inbound Website`, `Outbound` | One-Hot Encoded |
| `sales_rep` | Assigned sales executive | Categorical | `Sarah Jenkins` | One-Hot Encoded |
| `product_category` | Product suite being evaluated | Categorical | `Cloud Platform` | One-Hot Encoded |
| `deal_size` | Monetary estimated deal value | Numeric (Float) | `$150,000.00` | Scaled, capped at 99.5th percentile |
| `discount_percent` | Discount percentage offered | Numeric (Float) | `12.5%` | Imputed median if missing |
| `sales_stage` | Stage in pipeline | Categorical | `Closed Won`, `Proposal` | Excluded from prediction (Leakage) |
| `days_in_pipeline` | Pipeline duration in days | Numeric (Integer) | `45` | Scaled, capped at 99.5th percentile |
| `number_of_contacts` | Number of prospect contacts | Numeric (Integer) | `5` | Scaled |
| `competitor_involved`| Whether competitor is active | Boolean | `True` / `False` | Encoded 1 / 0 |
| `competitor_name` | Active competitor name | Categorical | `CompeteCorp`, `None` | Imputed 'None' if missing |
| `customer_relationship`| Client history classification | Categorical | `Existing Client`, `New Logo` | One-Hot Encoded |
| `previous_customer` | Has prior business history | Boolean | `True` / `False` | Encoded 1 / 0 |
| `decision_maker_engaged`| C-level / VP decision maker involved | Boolean | `True` / `False` | Encoded 1 / 0 |
| `proposal_submitted`| Formal proposal delivered | Boolean | `True` / `False` | Encoded 1 / 0 |
| `demo_completed` | Product demo conducted | Boolean | `True` / `False` | Encoded 1 / 0 |
| `follow_up_count` | Number of rep touchpoints | Numeric (Integer) | `8` | Scaled |
| `customer_budget` | Budget status | Categorical | `Budget Approved` | One-Hot Encoded |
| `urgency_level` | Prospect buying timeline | Categorical | `High`, `Medium`, `Low` | One-Hot Encoded |
| `contract_length` | Contract term duration | Categorical | `24 Months` | One-Hot Encoded |
| `payment_terms` | Invoicing & payment terms | Categorical | `Annual Upfront` | One-Hot Encoded |
| `quarter` | Fiscal quarter | Categorical | `Q1`, `Q2`, `Q3`, `Q4` | One-Hot Encoded |
| `month` | Month of opportunity | Categorical | `Jan`, `Feb`, `Mar` | Excluded |
| `outcome` | Final opportunity result | Target (Binary) | `Won` (1) / `Lost` (0) | Primary ML Target Variable |
