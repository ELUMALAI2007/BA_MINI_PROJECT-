# 🗣️ Academic Viva Questions & Detailed Answers (25+ QAs)

### Q1: What is B2B Sales Analytics?
**Answer**: B2B (Business-to-Business) Sales Analytics involves analyzing transaction, opportunity, and engagement data between commercial entities to uncover patterns, optimize revenue pipeline, and improve deal conversion rates.

### Q2: What is an Opportunity in B2B sales?
**Answer**: An opportunity represents a qualified prospective deal with an estimated monetary value, identified customer need, and active sales pipeline stage.

### Q3: What is Win–Loss Analysis?
**Answer**: Win–Loss Analysis is a diagnostic analytical practice that evaluates historical closed deals to determine why specific opportunities were won or lost across industries, deal sizes, competitors, and sales behaviors.

### Q4: Explain Descriptive, Diagnostic, Predictive, and Prescriptive Analytics in this project.
**Answer**:
* **Descriptive**: "What happened?" -> Win rate (e.g. 58%), Total Revenue, Average Deal Size.
* **Diagnostic**: "Why did it happen?" -> Loss patterns showing high loss rates when competitors are involved without decision-maker engagement.
* **Predictive**: "What will happen?" -> Machine learning model outputting 82% Win Probability for a new deal payload.
* **Prescriptive**: "What should management do?" -> Recommending executive sponsor intervention on deals >$100K.

### Q5: What is Data Leakage and how did you prevent it?
**Answer**: Data leakage occurs when information from the target variable or post-event state is accidentally included in predictive features during training. We prevented data leakage by explicitly excluding post-close attributes like `sales_stage` or final post-sale satisfaction feedback from the prediction feature set.

### Q6: Why did you evaluate multiple classification models?
**Answer**: Comparing baseline linear models (Logistic Regression) against non-linear ensemble algorithms (Random Forest, Gradient Boosting, Decision Trees) ensures selection of the model with the highest cross-validation ROC-AUC and F1 score for the specific dataset distribution.

### Q7: Why use ROC-AUC instead of Accuracy alone?
**Answer**: Accuracy can be misleading if class distribution is imbalanced. ROC-AUC evaluates model performance across all probability thresholds regardless of class balance.

### Q8: What is Precision and Recall in deal prediction?
**Answer**:
* **Precision**: Of all deals predicted as 'Won', what percentage actually won? (High precision avoids overestimating revenue).
* **Recall**: Of all deals that actually won, what percentage did the model correctly catch?

### Q9: How does the Feature Importance / Explainability module work?
**Answer**: Global feature importance extracts feature weights/coefficients from the trained model. Local explanation evaluates individual deal attributes against known model decision boundaries to display top positive drivers (e.g., decision maker engaged) and negative risk factors (e.g., long pipeline duration).

### Q10: How do you handle missing data in numerical vs categorical features?
**Answer**: Numerical missing values are imputed using median values to protect against skewness from outliers. Categorical missing values are imputed using mode or constant category labels like 'None'.

### Q11: What is Revenue at Risk?
**Answer**: Revenue at Risk is calculated as the sum of deal monetary values multiplied by their estimated probability of loss, representing total pipeline value vulnerable to non-conversion.

### Q12: What is One-Hot Encoding?
**Answer**: One-Hot Encoding converts categorical string variables into binary (0/1) indicator columns so distance-based and linear ML algorithms can compute mathematical parameters.

### Q13: What is Stratified Train-Test Split?
**Answer**: Stratified splitting ensures that the proportion of target classes ('Won' vs 'Lost') remains identical in both training and testing datasets.

### Q14: How does your system detect loss patterns automatically?
**Answer**: The Loss Pattern Intelligence engine evaluates multi-variable conditions (e.g., `Competitor = True & Deal Size > $100K`), computes the loss rate for that segment, and flags slices where the loss rate exceeds the baseline by a statistically significant margin.

### Q15: Why is scaling necessary for numerical features?
**Answer**: Scaling (StandardScaler) normalizes numerical variables to zero mean and unit variance, preventing high-magnitude features (like $500,000 deal size) from dominating smaller magnitude features (like 4 contacts) in distance or gradient-based algorithms.

### Q16: How do global filters work across the dashboard?
**Answer**: All backend endpoints accept filter parameters (`industry`, `region`, `sales_rep`, `quarter`, etc.) and apply dynamic Pandas boolean indexing to re-compute KPIs, charts, and recommendations from the filtered subset.

### Q17: What is the sales funnel conversion rate?
**Answer**: Funnel conversion measures the percentage of opportunities progressing sequentially from initial Lead stage through Qualified, Demo, Proposal, and Closed Won.

### Q18: What is the purpose of `model_metadata.json`?
**Answer**: `model_metadata.json` stores model governance details including training date, sample size, feature list, evaluation metrics, and candidate model benchmarks for auditability.

### Q19: What is probability calibration?
**Answer**: Calibration ensures that a predicted probability of 80% corresponds to an actual 80% empirical win rate in long-run testing.

### Q20: How does the custom CSV upload feature work?
**Answer**: The `/api/upload` endpoint parses uploaded CSV files, validates mandatory schema headers, executes the cleaning pipeline, saves processed records, and re-loads the runtime analytics engine without requiring server restart.
