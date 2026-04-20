"""
RiskLens — Model Service
Singleton service that loads model artifacts once and provides
prediction + SHAP explanation methods with vectorized operations.
"""

import json
import logging
import numpy as np
import pandas as pd
import joblib
import shap

log = logging.getLogger(__name__)


class ModelService:
    """Encapsulates model, scaler, explainer, and all inference logic."""

    __slots__ = (
        "model",
        "scaler",
        "feature_names",
        "explainer",
        "_shap_base_value",
        "_n_features",
        "_field_mapping",
    )

    # ── Class-level risk thresholds (avoid re-creating dicts per call) ────
    _RISK_THRESHOLDS = ((0.7, "HIGH"), (0.4, "MEDIUM"), (0.0, "LOW"))
    _RISK_COLORS = {"HIGH": "#ef4444", "MEDIUM": "#f59e0b", "LOW": "#10b981"}

    def __init__(self, model_path: str, scaler_path: str, feature_names_path: str):
        log.info("Loading model artifacts …")
        self.model = joblib.load(model_path)
        self.scaler = joblib.load(scaler_path)

        with open(feature_names_path, "r") as f:
            self.feature_names: list[str] = json.load(f)

        self._n_features = len(self.feature_names)

        # Pre-compute SHAP explainer once
        self.explainer = shap.TreeExplainer(self.model)

        # Cache base value — handle every shape SHAP might return:
        #   scalar float, 0-d ndarray, 1-element array, 2-element array (binary)
        ev = self.explainer.expected_value
        if isinstance(ev, np.ndarray):
            if ev.ndim == 0:
                # 0-dimensional array (scalar wrapped in ndarray)
                self._shap_base_value = float(ev.item())
            elif len(ev) > 1:
                # Binary classifier: index 1 = positive class
                self._shap_base_value = float(ev[1])
            else:
                self._shap_base_value = float(ev[0])
        elif isinstance(ev, (list, tuple)):
            self._shap_base_value = float(ev[1]) if len(ev) > 1 else float(ev[0])
        else:
            self._shap_base_value = float(ev)

        log.info("SHAP base value: %.6f", self._shap_base_value)

        # Pre-compute field mapping dict (model_feature → form_key)
        self._field_mapping = self._build_field_mapping()

        # Validate model can actually predict (fail fast on corrupt artifacts)
        self._validate_model()

        log.info(
            "Model ready — %s, %d features, SHAP explainer initialised",
            type(self.model).__name__,
            self._n_features,
        )

    def _validate_model(self):
        """Run a dummy prediction to ensure model + scaler are compatible."""
        try:
            dummy = pd.DataFrame(
                np.zeros((1, self._n_features), dtype=np.float64),
                columns=self.feature_names,
            )
            dummy_scaled = self.scaler.transform(dummy)
            proba = self.model.predict_proba(dummy_scaled)
            assert proba.shape == (1, 2), f"Unexpected proba shape: {proba.shape}"
            log.info("Model validation passed (dummy prediction OK)")
        except Exception as exc:
            log.error("Model validation FAILED: %s", exc)
            raise RuntimeError(f"Model artifacts are incompatible: {exc}") from exc

    # ── Field mapping ────────────────────────────────────────────────────
    def _build_field_mapping(self) -> dict[str, list[str]]:
        """
        For each model feature, build a priority-ordered list of possible
        keys the frontend might send.  Used once at startup; lookup is O(1).
        """
        explicit = {
            "LIMIT_BAL": "credit_limit",
            "SEX": "sex",
            "EDUCATION": "education",
            "MARRIAGE": "marriage",
            "AGE": "age",
            "PAY_0": "pay_0",
            "PAY_2": "pay_2",
            "PAY_3": "pay_3",
            "PAY_4": "pay_4",
            "PAY_5": "pay_5",
            "PAY_6": "pay_6",
            "BILL_AMT1": "bill_amt1",
            "BILL_AMT2": "bill_amt2",
            "BILL_AMT3": "bill_amt3",
            "BILL_AMT4": "bill_amt4",
            "BILL_AMT5": "bill_amt5",
            "BILL_AMT6": "bill_amt6",
            "PAY_AMT1": "pay_amt1",
            "PAY_AMT2": "pay_amt2",
            "PAY_AMT3": "pay_amt3",
            "PAY_AMT4": "pay_amt4",
            "PAY_AMT5": "pay_amt5",
            "PAY_AMT6": "pay_amt6",
        }
        mapping: dict[str, list[str]] = {}
        for feat in self.feature_names:
            keys = []
            form_key = explicit.get(feat)
            if form_key:
                keys.append(form_key)
            keys.append(feat.lower())
            keys.append(feat)
            mapping[feat] = keys
        return mapping

    # ── Risk helpers (vectorised) ────────────────────────────────────────
    @staticmethod
    def classify_risk_scalar(prob: float) -> str:
        if prob >= 0.7:
            return "HIGH"
        if prob >= 0.4:
            return "MEDIUM"
        return "LOW"

    @staticmethod
    def classify_risk_array(probs: np.ndarray) -> np.ndarray:
        """Fully vectorised risk classification — no Python loop."""
        labels = np.empty(probs.shape, dtype=object)
        labels[:] = "LOW"
        labels[probs >= 0.4] = "MEDIUM"
        labels[probs >= 0.7] = "HIGH"
        return labels

    @classmethod
    def risk_color(cls, label: str) -> str:
        return cls._RISK_COLORS.get(label, "#94a3b8")

    # ── SHAP ─────────────────────────────────────────────────────────────
    def _shap_values(self, X_scaled: np.ndarray) -> np.ndarray:
        """Compute SHAP values; always returns shape (n, features)."""
        sv = self.explainer.shap_values(X_scaled)
        if isinstance(sv, list):
            sv = sv[1]  # positive-class explanations
        return sv

    def _top_k_contributions(self, shap_row: np.ndarray, k: int) -> list[dict]:
        """Extract top-k absolute SHAP contributors for a single row."""
        abs_vals = np.abs(shap_row)
        # argpartition is O(n) vs O(n log n) for full sort
        if k < len(abs_vals):
            idx = np.argpartition(abs_vals, -k)[-k:]
            idx = idx[np.argsort(abs_vals[idx])[::-1]]
        else:
            idx = np.argsort(abs_vals)[::-1]
        return [
            {
                "feature": self.feature_names[i],
                "value": float(shap_row[i]),
                "abs_value": float(abs_vals[i]),
            }
            for i in idx
        ]

    def _batch_feature_importance(self, shap_vals: np.ndarray, k: int) -> list[dict]:
        """Mean |SHAP| importance across batch rows."""
        mean_abs = np.mean(np.abs(shap_vals), axis=0)
        if k < len(mean_abs):
            idx = np.argpartition(mean_abs, -k)[-k:]
            idx = idx[np.argsort(mean_abs[idx])[::-1]]
        else:
            idx = np.argsort(mean_abs)[::-1]
        return [
            {"feature": self.feature_names[i], "importance": float(mean_abs[i])}
            for i in idx
        ]

    # ── Single prediction ────────────────────────────────────────────────
    def predict_single(self, data: dict, top_k: int = 15) -> dict:
        """Run a single prediction with SHAP explanation."""
        # Build feature vector using pre-computed mapping
        values = np.zeros(self._n_features, dtype=np.float64)
        for i, feat in enumerate(self.feature_names):
            for key in self._field_mapping[feat]:
                if key in data:
                    try:
                        values[i] = float(data[key])
                    except (ValueError, TypeError):
                        values[i] = 0.0
                    break

        X = values.reshape(1, -1)
        X_scaled = self.scaler.transform(X)

        prob = float(self.model.predict_proba(X_scaled)[0, 1])
        pred = int(prob >= 0.5)
        risk = self.classify_risk_scalar(prob)

        shap_row = self._shap_values(X_scaled)[0]
        contributions = self._top_k_contributions(shap_row, top_k)

        return {
            "prediction": pred,
            "probability": round(prob, 4),
            "risk_label": risk,
            "risk_color": self.risk_color(risk),
            "confidence": round(max(prob, 1.0 - prob), 4),
            "shap_values": contributions,
            "shap_base_value": self._shap_base_value,
            "input_features": dict(zip(self.feature_names, values.tolist())),
        }

    # ── Batch prediction ─────────────────────────────────────────────────
    def predict_batch(
        self, rows: list[dict], top_k: int = 15, shap_sample: int = 500
    ) -> dict:
        """Run batch predictions with summary stats & SHAP importance."""
        if not rows:
            raise ValueError("No data rows provided")

        df = pd.DataFrame(rows)

        # Drop non-feature columns
        if "ID" in df.columns:
            df.drop(columns=["ID"], inplace=True)

        target_col = "default.payment.next.month"
        actual_values = None
        if target_col in df.columns:
            actual_values = df[target_col].to_numpy(dtype=np.int32)
            df.drop(columns=[target_col], inplace=True)

        # Ensure correct feature set & order
        for feat in self.feature_names:
            if feat not in df.columns:
                df[feat] = 0.0

        X = df[self.feature_names].apply(pd.to_numeric, errors="coerce").fillna(0).to_numpy(dtype=np.float64)
        X_scaled = self.scaler.transform(X)

        # Predictions (vectorised)
        probs = self.model.predict_proba(X_scaled)[:, 1].astype(np.float64)
        preds = (probs >= 0.5).astype(np.int32)
        risk_labels = self.classify_risk_array(probs)

        # SHAP — subsample large batches for speed
        shap_n = min(len(X_scaled), shap_sample)
        if shap_n < len(X_scaled):
            shap_idx = np.random.default_rng(42).choice(len(X_scaled), shap_n, replace=False)
            shap_X = X_scaled[shap_idx]
        else:
            shap_X = X_scaled
        shap_vals = self._shap_values(shap_X)
        feature_importance = self._batch_feature_importance(shap_vals, top_k)

        # Build per-row result list (vectorised prep, minimal Python)
        total = len(preds)
        rounded_probs = np.round(probs, 4)

        row_results = []
        for i in range(total):
            row = {
                "row_index": i,
                "prediction": int(preds[i]),
                "probability": float(rounded_probs[i]),
                "risk_label": str(risk_labels[i]),
                "risk_color": self.risk_color(risk_labels[i]),
            }
            if actual_values is not None:
                row["actual"] = int(actual_values[i])
            row_results.append(row)

        # Summary (pure numpy)
        high_mask = risk_labels == "HIGH"
        med_mask = risk_labels == "MEDIUM"
        low_mask = risk_labels == "LOW"
        high_risk = int(np.sum(high_mask))
        medium_risk = int(np.sum(med_mask))
        low_risk = int(np.sum(low_mask))
        default_count = int(np.sum(preds))

        # Histogram (numpy)
        hist_counts, hist_edges = np.histogram(probs, bins=10, range=(0.0, 1.0))

        return {
            "summary": {
                "total_rows": total,
                "default_predicted": default_count,
                "non_default_predicted": total - default_count,
                "high_risk_count": high_risk,
                "medium_risk_count": medium_risk,
                "low_risk_count": low_risk,
                "high_risk_percentage": round(high_risk / total * 100, 1) if total else 0.0,
                "average_probability": round(float(np.mean(probs)), 4),
            },
            "predictions": row_results,
            "feature_importance": feature_importance,
            "risk_distribution": [
                {"name": "Low Risk", "value": low_risk, "color": "#10b981"},
                {"name": "Medium Risk", "value": medium_risk, "color": "#f59e0b"},
                {"name": "High Risk", "value": high_risk, "color": "#ef4444"},
            ],
            "probability_distribution": [
                {
                    "range": f"{hist_edges[j]:.1f}-{hist_edges[j + 1]:.1f}",
                    "count": int(hist_counts[j]),
                }
                for j in range(len(hist_counts))
            ],
        }
