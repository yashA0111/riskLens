"""
RiskLens — Production Server Entry Point
Uses Waitress (Windows-compatible) as the production WSGI server.

Usage:
  python serve.py                          # defaults: 0.0.0.0:5000, 4 threads
  HOST=127.0.0.1 PORT=8080 python serve.py # custom host/port
"""

import logging
import os
import sys

from app import create_app
from config import ProductionConfig

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s — %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
log = logging.getLogger("risklens")

if __name__ == "__main__":
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "5000"))
    threads = int(os.environ.get("THREADS", "4"))

    log.info("=" * 60)
    log.info("  RiskLens — Production Server")
    log.info("  Host: %s  Port: %d  Threads: %d", host, port, threads)
    log.info("=" * 60)

    try:
        app = create_app(config=ProductionConfig)
    except Exception as exc:
        log.critical("Failed to create application: %s", exc)
        sys.exit(1)

    try:
        from waitress import serve
        log.info("Starting Waitress WSGI server …")
        serve(app, host=host, port=port, threads=threads)
    except ImportError:
        log.warning("Waitress not installed — falling back to Flask dev server")
        app.run(host=host, port=port, debug=False)
