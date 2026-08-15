# 📐 Business Analytics Methodology & CRISP-DM Lifecycle

This project strictly adheres to the standard **CRISP-DM (Cross-Industry Standard Process for Data Mining)** methodology framework for Business Analytics:

---

## Phase 1: Business Understanding
* **Primary Objective**: Determine why B2B sales opportunities are won or lost, predict future win probabilities, and generate data-driven strategies to improve conversion rates.
* **Core Questions**:
  - What factors distinguish won deals from lost deals?
  - Which customer segments or competitors produce the highest loss rates?
  - What is the estimated win probability for a given opportunity?

---

## Phase 2: Data Understanding
* Collection of opportunity-level metrics: Deal size, discount percent, pipeline duration, competitor presence, sales rep, decision-maker engagement, product category, and customer relationship.

---

## Phase 3: Data Preparation
* Handling missing values via median/mode imputation.
* Deduplication of opportunity IDs.
* Text normalization across categorical attributes.
* Outlier capping at 99.5 percentile for monetary deal sizes and pipeline duration.
* **Data Leakage Prevention**: Post-close outcome information is strictly excluded from predictive features.

---

## Phase 4: Exploratory Data Analysis (EDA) & Descriptive Analytics
* Calculation of overall Win Rate, Loss Rate, Pipeline Value, Won Revenue, Lost Revenue, and Revenue at Risk.
* Segmentation breakdown by Industry, Deal Size Bands, Sales Cycle Bands, Competitor Presence, and Sales Representative performance.

---

## Phase 5: Feature Engineering
* Derivation of deal size bands, pipeline duration bands, interaction terms (e.g. Large deal + Competitor involved), and sales engagement index scores.

---

## Phase 6 & 7: Model Building & Evaluation
* Training candidate classification models: Logistic Regression, Decision Tree, Random Forest, Gradient Boosting.
* Evaluation using Accuracy, Precision, Recall, F1 Score, ROC-AUC, and Confusion Matrix.

---

## Phase 8 & 9: Deployment & Business Recommendations
* Operationalizing via FastAPI REST services and interactive React analytics dashboard.
* Dynamic strategic recommendations generated based on empirical segment win rate variance.
