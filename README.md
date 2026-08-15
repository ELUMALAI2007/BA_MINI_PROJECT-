# 🚀 B2B Win–Loss Analysis, Deal Win Probability Prediction & Loss Pattern Intelligence

An end-to-end, production-grade Business Analytics & Machine Learning application built for B2B sales teams and business analytics academic projects.

---

## 🎯 Problem Statement

> **“Win–loss analysis for B2B deals using opportunity-level data to model probability of winning and identify patterns where the company frequently loses deals.”**

---

## 🏗️ Core Features

1. **Executive Analytics Dashboard**: Real-time KPIs for Total Opportunities, Win Rate, Loss Rate, Total Pipeline Value, Won Revenue, Lost Revenue, Revenue at Risk, and Average Sales Cycle.
2. **Win–Loss Segment Analytics**: Deep-dive breakdowns by Industry, Deal Size Bands, Sales Cycle Bands, Competitor Impact, Lead Source, and Sales Representatives.
3. **Loss Pattern Intelligence**: Automated multi-variable loss pattern detection discovering exact conditions (e.g. deals >$100K with competitor presence) driving high deal failure rates.
4. **Sales Funnel & Stage Analysis**: Conversion rates and stage drop-off tracking from Lead qualification to Closed Won.
5. **New Opportunity Deal Win Predictor**: Interactive ML prediction center with animated circular probability gauge, risk level classification (Low, Moderate, High, Critical Risk), and local positive/negative factor drivers.
6. **Strategic Management Action Engine**: Dynamic "What Should Management Do?" priority recommendations derived from empirical data analysis.
7. **Opportunity Explorer**: Paginated, filterable, and searchable table of B2B deal records.
8. **Model Governance & Evaluation**: Benchmarks comparing Logistic Regression, Decision Trees, Random Forest, and Gradient Boosting with ROC-AUC, precision, recall, confusion matrix, and feature importances.
9. **Data Quality & CSV Upload**: Data health audit diagnostic cards (raw rows, clean rows, duplicate removal, missing value imputation, outlier capping) and custom CSV dataset uploader.
10. **Academic Defense & Viva Resources**: Comprehensive documentation suite including 25+ Viva QA pairs, presentation notes, data dictionary, and CRISP-DM methodology.

---

## 🛠️ Technology Stack

* **Backend**: Python 3.13, FastAPI, Uvicorn, Pydantic v2
* **Data Science & ML**: Pandas, NumPy, SciPy, Scikit-Learn, Joblib
* **Testing**: Pytest, TestClient
* **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide Icons

---

## 📁 Project Structure

```text
ba_mini _project/
├── data/
│   ├── raw/b2b_opportunities.csv
│   └── processed/cleaned_opportunities.csv
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── api/ (routes_analytics.py, routes_prediction.py, routes_data.py)
│   ├── services/ (analytics_service.py, prediction_service.py, loss_pattern_service.py, recommendation_service.py)
│   ├── models/schemas.py
│   └── utils/ (preprocessing.py, validation.py)
├── ml/
│   ├── dataset_generator.py
│   ├── preprocessing.py
│   ├── feature_engineering.py
│   ├── train.py
│   ├── evaluate.py
│   ├── explain.py
│   └── predict.py
├── models/
│   ├── best_model.joblib
│   ├── preprocessor.joblib
│   └── model_metadata.json
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── src/ (App.jsx, main.jsx, index.css, components/, pages/, services/api.js)
├── tests/
│   ├── test_preprocessing.py
│   ├── test_model.py
│   └── test_api.py
└── docs/
    ├── architecture.md
    ├── methodology.md
    ├── data_dictionary.md
    ├── business_insights.md
    ├── presentation_notes.md
    └── viva_questions.md
```

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Python 3.11+
- Node.js v18+ & npm

### 2. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 3. Generate Dataset & Train Models (If needed)
```bash
python ml/dataset_generator.py
python ml/train.py
```

### 4. Run Backend API
```bash
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```
API Documentation available at: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 5. Run Frontend React App
```bash
cd frontend
npm install
npm run dev
```
Open Browser at: [http://localhost:5173/](http://localhost:5173/)

### 6. Run Automated Test Suite
```bash
python -m pytest tests/
```
