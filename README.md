# RiskLens — Explainable AI for Credit Risk

> Predict credit default with machine learning, then explain every decision with full mathematical transparency.

![RiskLens](https://img.shields.io/badge/RiskLens-MVP-6366f1?style=for-the-badge)
![XGBoost](https://img.shields.io/badge/XGBoost-0.78_AUC-10b981?style=for-the-badge)
![SHAP](https://img.shields.io/badge/SHAP-Explainable-22d3ee?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-000?style=for-the-badge)

---

## Overview

RiskLens is an open, transparent AI system for credit risk analysis. It demonstrates a production-quality ML pipeline with:

- **XGBoost** gradient-boosted trees for credit default prediction (ROC-AUC: 0.78)
- **SHAP** (SHapley Additive exPlanations) for game-theory-based feature attribution
- **Logistic Regression** baseline for interpretable comparison
- A polished **Next.js** frontend with glassmorphism design, Framer Motion animations, and interactive SHAP visualizations

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌───────────────────┐
│  Next.js     │────▶│  Flask API       │────▶│  XGBoost Model    │
│  Frontend    │◀────│  /predict        │◀────│  + SHAP Explainer │
│  :3000       │     │  :5000           │     │  + StandardScaler │
└─────────────┘     └──────────────────┘     └───────────────────┘
```

## Quick Start

### Prerequisites

- Python 3.10+ with `pip`
- Node.js 18+ with `npm`

### 1. Train the Model

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
python ml/train_model.py
```

### 2. Start the Backend

```bash
# Development
python app.py

# Production
python serve.py
```

The API will be available at `http://localhost:5000`. Check health:

```bash
curl http://localhost:5000/health
```

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Docker Deployment

Build and run both services with Docker Compose:

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend:  http://localhost:5000

---

## API Reference

### `GET /health`

Health check. Returns model type and feature count.

### `POST /predict`

Main prediction endpoint.

**Single prediction:**

```json
{
  "type": "single",
  "data": {
    "credit_limit": 50000,
    "age": 30,
    "sex": 1,
    "education": 2,
    "marriage": 2,
    "pay_0": 0,
    "pay_2": 0,
    "pay_3": 0,
    "pay_4": 0,
    "pay_5": 0,
    "pay_6": 0,
    "bill_amt1": 20000,
    "bill_amt2": 18000,
    "bill_amt3": 17000,
    "bill_amt4": 16000,
    "bill_amt5": 15000,
    "bill_amt6": 14000,
    "pay_amt1": 2000,
    "pay_amt2": 1800,
    "pay_amt3": 1500,
    "pay_amt4": 1500,
    "pay_amt5": 1200,
    "pay_amt6": 1000
  }
}
```

**Batch prediction:**

```json
{
  "type": "batch",
  "data": {
    "rows": [
      { "LIMIT_BAL": 50000, "SEX": 1, "EDUCATION": 2, ... },
      { "LIMIT_BAL": 120000, "SEX": 2, "EDUCATION": 1, ... }
    ]
  }
}
```

### `GET /features`

Returns the list of expected feature names.

---

## Project Structure

```
RiskLens/
├── backend/
│   ├── app.py              # Flask app factory + routes
│   ├── config.py           # Configuration classes
│   ├── model_service.py    # ML inference + SHAP logic
│   ├── serve.py            # Production Waitress server
│   ├── requirements.txt    # Python dependencies
│   ├── Dockerfile          # Backend container
│   └── ml/
│       ├── train_model.py  # Training pipeline
│       ├── model.pkl       # Trained XGBoost model
│       ├── scaler.pkl      # StandardScaler
│       └── feature_names.json
├── frontend/
│   ├── src/
│   │   ├── app/            # Next.js pages (landing, demo, architecture)
│   │   ├── components/     # React components
│   │   └── lib/            # Utilities
│   ├── Dockerfile          # Frontend container
│   └── package.json
├── docker-compose.yml      # Full-stack orchestration
├── UCI_Credit_Card.csv     # Training dataset
└── README.md
```

---

## Dataset

Taiwan Credit Card Default dataset (30,000 rows, 23 features). Target: `default.payment.next.month`.

Key features: credit limit, payment history (PAY_0–PAY_6), bill amounts (BILL_AMT1–6), payment amounts (PAY_AMT1–6), demographics.

---

## Future Scope

- **LSTM** for sequential payment behavior analysis
- **Autoencoder** for unsupervised anomaly detection
- **GenAI Risk Narrator** for human-readable assessment narratives
- **Document Parser** for automated PDF extraction
- **Conversational Audit** for interactive model interrogation

---

## License

MIT
