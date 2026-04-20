"""
RiskLens — Model Training Pipeline
Trains XGBoost + Logistic Regression on the Taiwan Credit Card Default dataset.
Evaluates both models, saves the best one along with scaler and feature metadata.
"""

import os
import json
import warnings
import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    roc_auc_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report,
)
from xgboost import XGBClassifier

warnings.filterwarnings("ignore")

# ─── Paths ───────────────────────────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "..", "..", "UCI_Credit_Card.csv")
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
SCALER_PATH = os.path.join(BASE_DIR, "scaler.pkl")
FEATURE_NAMES_PATH = os.path.join(BASE_DIR, "feature_names.json")


def load_and_prepare_data(path: str):
    """Load the dataset, drop ID, separate features and target."""
    print("=" * 60)
    print("RISKLENS — MODEL TRAINING PIPELINE")
    print("=" * 60)

    df = pd.read_csv(path)
    print(f"\n[OK] Dataset loaded: {df.shape[0]} rows, {df.shape[1]} columns")

    # Drop non-informative ID column
    if "ID" in df.columns:
        df = df.drop(columns=["ID"])

    target_col = "default.payment.next.month"
    X = df.drop(columns=[target_col])
    y = df[target_col]

    print(f"[OK] Features: {X.shape[1]}")
    print(f"[OK] Target distribution:")
    print(f"  - No default (0): {(y == 0).sum()} ({(y == 0).mean():.1%})")
    print(f"  - Default   (1): {(y == 1).sum()} ({(y == 1).mean():.1%})")

    return X, y


def train_and_evaluate(X, y):
    """Train LR baseline + XGBoost, evaluate, return best model."""

    feature_names = list(X.columns)

    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    print(f"\n[OK] Train/test split: {X_train.shape[0]} train, {X_test.shape[0]} test")

    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    results = {}

    # ── Logistic Regression (baseline) ────────────────────────────────────
    print("\n" + "-" * 40)
    print("Training Logistic Regression (baseline)...")
    lr = LogisticRegression(
        max_iter=1000,
        random_state=42,
        class_weight="balanced",
    )
    lr.fit(X_train_scaled, y_train)

    lr_probs = lr.predict_proba(X_test_scaled)[:, 1]
    lr_preds = lr.predict(X_test_scaled)

    lr_auc = roc_auc_score(y_test, lr_probs)
    lr_prec = precision_score(y_test, lr_preds)
    lr_recall = recall_score(y_test, lr_preds)
    lr_f1 = f1_score(y_test, lr_preds)

    print(f"  ROC-AUC:   {lr_auc:.4f}")
    print(f"  Precision: {lr_prec:.4f}")
    print(f"  Recall:    {lr_recall:.4f}")
    print(f"  F1:        {lr_f1:.4f}")
    results["lr"] = {"model": lr, "auc": lr_auc, "name": "Logistic Regression"}

    # ── XGBoost (primary) ─────────────────────────────────────────────────
    print("\n" + "-" * 40)
    print("Training XGBoost...")

    # Calculate scale_pos_weight for class imbalance
    neg_count = (y_train == 0).sum()
    pos_count = (y_train == 1).sum()
    scale_pos_weight = neg_count / pos_count

    xgb = XGBClassifier(
        n_estimators=300,
        max_depth=5,
        learning_rate=0.05,
        subsample=0.8,
        colsample_bytree=0.8,
        scale_pos_weight=scale_pos_weight,
        random_state=42,
        eval_metric="auc",
        use_label_encoder=False,
    )
    xgb.fit(X_train_scaled, y_train, verbose=False)

    xgb_probs = xgb.predict_proba(X_test_scaled)[:, 1]
    xgb_preds = xgb.predict(X_test_scaled)

    xgb_auc = roc_auc_score(y_test, xgb_probs)
    xgb_prec = precision_score(y_test, xgb_preds)
    xgb_recall = recall_score(y_test, xgb_preds)
    xgb_f1 = f1_score(y_test, xgb_preds)

    print(f"  ROC-AUC:   {xgb_auc:.4f}")
    print(f"  Precision: {xgb_prec:.4f}")
    print(f"  Recall:    {xgb_recall:.4f}")
    print(f"  F1:        {xgb_f1:.4f}")
    results["xgb"] = {"model": xgb, "auc": xgb_auc, "name": "XGBoost"}

    # ── Select best model ─────────────────────────────────────────────────
    best_key = max(results, key=lambda k: results[k]["auc"])
    best = results[best_key]
    print(f"\n{'=' * 40}")
    print(f"[OK] Best model: {best['name']} (ROC-AUC: {best['auc']:.4f})")
    print(f"{'=' * 40}")

    # Detailed classification report for best model
    if best_key == "xgb":
        best_preds = xgb_preds
        cm = confusion_matrix(y_test, xgb_preds)
    else:
        best_preds = lr_preds
        cm = confusion_matrix(y_test, lr_preds)

    print(f"\nConfusion Matrix:")
    print(f"  TN={cm[0][0]}  FP={cm[0][1]}")
    print(f"  FN={cm[1][0]}  TP={cm[1][1]}")
    print(f"\nClassification Report:")
    print(classification_report(y_test, best_preds, target_names=["No Default", "Default"]))

    return best["model"], scaler, feature_names


def save_artifacts(model, scaler, feature_names):
    """Save trained model, scaler, and feature names to disk."""
    joblib.dump(model, MODEL_PATH)
    print(f"[OK] Model saved to {MODEL_PATH}")

    joblib.dump(scaler, SCALER_PATH)
    print(f"[OK] Scaler saved to {SCALER_PATH}")

    with open(FEATURE_NAMES_PATH, "w") as f:
        json.dump(feature_names, f, indent=2)
    print(f"[OK] Feature names saved to {FEATURE_NAMES_PATH}")


if __name__ == "__main__":
    X, y = load_and_prepare_data(DATA_PATH)
    model, scaler, feature_names = train_and_evaluate(X, y)
    save_artifacts(model, scaler, feature_names)
    print("\n[OK] Training pipeline complete!")
