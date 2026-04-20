"""
RiskLens — Flask Backend API
Thin routing layer. All ML logic lives in model_service.py.
"""

import logging
import os
import time
import gzip
from io import BytesIO

from flask import Flask, request, jsonify
from flask_cors import CORS

from config import Config, DevelopmentConfig, ProductionConfig
from model_service import ModelService

# ── Logging ──────────────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s — %(message)s",
    datefmt="%H:%M:%S",
)
log = logging.getLogger("risklens")


# ── App factory ──────────────────────────────────────────────────────────
def create_app(config=None) -> Flask:
    """Application factory — makes the app testable and configurable."""
    app = Flask(__name__)

    # Load config
    cfg = config or DevelopmentConfig
    app.config.from_object(cfg)
    app.config["MAX_CONTENT_LENGTH"] = cfg.MAX_CONTENT_LENGTH

    # CORS
    CORS(app, origins=cfg.CORS_ORIGINS)

    # Load model service (singleton for the lifetime of the process)
    svc = ModelService(
        model_path=cfg.MODEL_PATH,
        scaler_path=cfg.SCALER_PATH,
        feature_names_path=cfg.FEATURE_NAMES_PATH,
    )

    # ── Middleware: security headers ─────────────────────────────────────
    @app.after_request
    def set_security_headers(response):
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
        # Prevent caching of API responses
        if request.path.startswith("/predict"):
            response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
        return response

    # ── Middleware: gzip compression ─────────────────────────────────────
    @app.after_request
    def compress_response(response):
        """Gzip responses > COMPRESS_MIN_SIZE if the client accepts it."""
        accept_encoding = request.headers.get("Accept-Encoding", "")
        if (
            response.status_code < 200
            or response.status_code >= 300
            or response.direct_passthrough
            or "gzip" not in accept_encoding
            or "Content-Encoding" in response.headers
        ):
            return response

        data = response.get_data()
        if len(data) < cfg.COMPRESS_MIN_SIZE:
            return response

        buf = BytesIO()
        with gzip.GzipFile(fileobj=buf, mode="wb", compresslevel=cfg.COMPRESS_LEVEL) as gz:
            gz.write(data)

        compressed = buf.getvalue()
        # Only use compressed version if it's actually smaller
        if len(compressed) < len(data):
            response.set_data(compressed)
            response.headers["Content-Encoding"] = "gzip"
            response.headers["Content-Length"] = len(compressed)
            response.headers["Vary"] = "Accept-Encoding"

        return response

    # ── Middleware: request timing ────────────────────────────────────────
    @app.before_request
    def start_timer():
        request._start_time = time.perf_counter()

    @app.after_request
    def log_request(response):
        duration = (time.perf_counter() - getattr(request, "_start_time", time.perf_counter())) * 1000
        log.info(
            "%s %s → %s (%.1f ms)",
            request.method,
            request.path,
            response.status_code,
            duration,
        )
        return response

    # ── Error handlers ───────────────────────────────────────────────────
    @app.errorhandler(413)
    def payload_too_large(e):
        return jsonify({"error": "Payload too large. Maximum size is 16 MB."}), 413

    @app.errorhandler(400)
    def bad_request(e):
        return jsonify({"error": str(e)}), 400

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "Endpoint not found"}), 404

    @app.errorhandler(405)
    def method_not_allowed(e):
        return jsonify({"error": "Method not allowed"}), 405

    @app.errorhandler(500)
    def internal_error(e):
        log.exception("Unhandled exception")
        return jsonify({"error": "Internal server error"}), 500

    # ── Routes ───────────────────────────────────────────────────────────
    @app.route("/health", methods=["GET"])
    def health():
        """Health check endpoint."""
        return jsonify({
            "status": "ok",
            "model": type(svc.model).__name__,
            "features": len(svc.feature_names),
        })

    @app.route("/predict", methods=["POST"])
    def predict():
        """Main prediction endpoint. Accepts type='single' or type='batch'."""
        data = request.get_json(silent=True)
        if not data:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        prediction_type = data.get("type", "single")
        payload = data.get("data")

        if payload is None:
            return jsonify({"error": "Missing 'data' field in request body"}), 400

        try:
            if prediction_type == "single":
                result = svc.predict_single(payload, top_k=cfg.SHAP_TOP_K)
                return jsonify(result)

            elif prediction_type == "batch":
                rows = payload.get("rows", [])
                if not rows:
                    return jsonify({"error": "No data rows provided in data.rows"}), 400
                if len(rows) > cfg.MAX_BATCH_ROWS:
                    return jsonify({
                        "error": f"Batch size {len(rows)} exceeds limit of {cfg.MAX_BATCH_ROWS}"
                    }), 400

                result = svc.predict_batch(
                    rows,
                    top_k=cfg.SHAP_TOP_K,
                    shap_sample=cfg.SHAP_BATCH_SAMPLE,
                )
                return jsonify(result)

            else:
                return jsonify({"error": f"Unknown prediction type: {prediction_type}"}), 400

        except ValueError as ve:
            return jsonify({"error": str(ve)}), 400
        except Exception:
            log.exception("Prediction failed for type=%s", prediction_type)
            return jsonify({"error": "Prediction failed — check server logs"}), 500

    @app.route("/features", methods=["GET"])
    def get_features():
        """Return expected feature names for the model."""
        return jsonify({
            "features": svc.feature_names,
            "count": len(svc.feature_names),
        })

    return app


# ── Dev server entry point ───────────────────────────────────────────────
if __name__ == "__main__":
    app = create_app(config=DevelopmentConfig)
    app.run(debug=True, port=5000)
