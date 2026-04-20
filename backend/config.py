"""
RiskLens — Application Configuration
Centralized config for Flask app, model paths, and runtime settings.
"""

import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ML_DIR = os.path.join(BASE_DIR, "ml")


class Config:
    """Base configuration."""

    # Flask
    DEBUG = False
    TESTING = False
    JSON_SORT_KEYS = False
    SECRET_KEY = os.environ.get("SECRET_KEY", "risklens-dev-key-change-in-production")
    PROPAGATE_EXCEPTIONS = True

    # CORS
    CORS_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"]

    # Request limits
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB max upload
    MAX_BATCH_ROWS = 50_000

    # Model artifacts
    MODEL_PATH = os.path.join(ML_DIR, "model.pkl")
    SCALER_PATH = os.path.join(ML_DIR, "scaler.pkl")
    FEATURE_NAMES_PATH = os.path.join(ML_DIR, "feature_names.json")

    # SHAP
    SHAP_TOP_K = 15  # Top-K features in explanation response
    SHAP_BATCH_SAMPLE = 500  # Max rows to compute SHAP for in batch mode

    # Response
    COMPRESS_MIN_SIZE = 500  # Min response bytes before gzip kicks in
    COMPRESS_LEVEL = 6


class DevelopmentConfig(Config):
    DEBUG = True
    CORS_ORIGINS = "*"


class ProductionConfig(Config):
    DEBUG = False
    CORS_ORIGINS = [
        origin.strip()
        for origin in os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",")
        if origin.strip()
    ]
    SECRET_KEY = os.environ.get("SECRET_KEY", Config.SECRET_KEY)
