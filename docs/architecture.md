# 🏗️ System Architecture & Engineering Specifications

## 1. System Overview

The **B2B Win–Loss Analysis & Deal Win Probability Intelligence System** is an end-to-end analytical platform designed to evaluate historical B2B sales opportunities, quantify win/loss metrics, identify complex loss patterns, predict win probabilities for new opportunities, and generate actionable business recommendations.

```
+-----------------------------------------------------------------------+
|                            USER INTERFACE                             |
|              React + Vite + Tailwind CSS + Recharts UI                |
+-----------------------------------------------------------------------+
                                   |  HTTP / REST JSON
                                   v
+-----------------------------------------------------------------------+
|                           FASTAPI BACKEND                             |
|  +----------------------+ +--------------------+ +-----------------+  |
|  | Analytics Service    | | Loss Pattern Engine| | Predictor API   |  |
|  +----------------------+ +--------------------+ +-----------------+  |
+-----------------------------------------------------------------------+
          |                        |                        |
          v                        v                        v
+------------------+     +------------------+     +-------------------+
| Processed Data   |     | Machine Learning |     | Feature           |
| CSV Engine       |     | Model (.joblib)  |     | Attribution Engine|
+------------------+     +------------------+     +-------------------+
```

---

## 2. Technology Stack

* **Backend Framework**: Python 3.13, FastAPI, Uvicorn
* **Data Processing & Analytics**: Pandas, NumPy, SciPy
* **Machine Learning**: Scikit-Learn (Logistic Regression, Decision Trees, Random Forest, Gradient Boosting)
* **Model Serialization**: Joblib
* **API Validation**: Pydantic v2
* **Testing**: Pytest, HTTPX TestClient
* **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide Icons
