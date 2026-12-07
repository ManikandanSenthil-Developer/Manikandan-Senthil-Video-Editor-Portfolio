import os
from pathlib import Path
from celery import Celery
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

DEFAULT_BROKER = f"sqla+sqlite:///{(BACKEND_DIR / 'celery_broker.db').as_posix()}"
DEFAULT_BACKEND = f"db+sqlite:///{(BACKEND_DIR / 'celery_results.db').as_posix()}"

BROKER_URL = os.getenv("CELERY_BROKER_URL", "").strip() or DEFAULT_BROKER
RESULT_BACKEND = os.getenv("CELERY_RESULT_BACKEND", "").strip()

if not RESULT_BACKEND:
    if BROKER_URL.startswith(("redis://", "rediss://")):
        RESULT_BACKEND = BROKER_URL
    elif BROKER_URL.startswith("sqla+sqlite://"):
        RESULT_BACKEND = DEFAULT_BACKEND

celery_app = Celery(
    "portfolio_tasks",
    broker=BROKER_URL,
    backend=RESULT_BACKEND or None,
    include=["backend.tasks"],
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_acks_late=True,
    worker_prefetch_multiplier=1,
)
