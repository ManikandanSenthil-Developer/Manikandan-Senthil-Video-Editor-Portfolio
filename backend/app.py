import os
import re
import time
from collections import defaultdict
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

from backend.celery_app import BROKER_URL, celery_app
from backend.tasks import send_contact_email_task

BASE_DIR = Path(__file__).resolve().parent.parent

EMAIL_REGEX = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
RATE_LIMIT_WINDOW_SEC = 600
RATE_LIMIT_MAX = 5
_ip_requests: dict[str, list[float]] = defaultdict(list)

app = FastAPI(title="Portfolio Contact Celery API", version="1.0.0")

allowed_origins_env = os.getenv("ALLOWED_ORIGINS", "http://localhost:8080,http://127.0.0.1:8080")
allowed_origins = [o.strip() for o in allowed_origins_env.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["POST", "GET", "OPTIONS"],
    allow_headers=["Content-Type"],
)


class ContactPayload(BaseModel):
    name: str = Field(default="")
    email: str = Field(default="")
    subject: str = Field(default="")
    projectType: Optional[str] = Field(default="YouTube / Long-Form Edit")
    message: str = Field(default="")
    honeypot: Optional[str] = Field(default="")


def _check_rate_limit(ip: str) -> bool:
    now = time.time()
    recent = [ts for ts in _ip_requests[ip] if now - ts < RATE_LIMIT_WINDOW_SEC]
    if not recent:
        _ip_requests.pop(ip, None)
    else:
        _ip_requests[ip] = recent

    if len(recent) >= RATE_LIMIT_MAX:
        return False

    _ip_requests[ip].append(now)
    return True


def _validate_payload(data: ContactPayload) -> dict[str, str]:
    errors: dict[str, str] = {}

    if data.honeypot and data.honeypot.strip():
        errors["honeypot"] = "Spam detected."
        return errors

    name = data.name.strip()
    email = data.email.strip()
    subject = data.subject.strip()
    message = data.message.strip()

    if len(name) < 2:
        errors["name"] = "Full name is required (at least 2 characters)."
    elif len(name) > 100:
        errors["name"] = "Name must not exceed 100 characters."

    if not EMAIL_REGEX.match(email):
        errors["email"] = "A valid email address is required."
    elif len(email) > 200:
        errors["email"] = "Email must not exceed 200 characters."

    if len(subject) < 2:
        errors["subject"] = "Subject is required (at least 2 characters)."
    elif len(subject) > 200:
        errors["subject"] = "Subject must not exceed 200 characters."

    if len(message) < 5:
        errors["message"] = "Message is required (at least 5 characters)."
    elif len(message) > 5000:
        errors["message"] = "Message must not exceed 5000 characters."

    return errors


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "broker": BROKER_URL.split("://")[0] + "://",
    }


@app.post("/api/contact")
def enqueue_contact_email(payload: ContactPayload, request: Request):
    client_ip = request.client.host if request.client else "127.0.0.1"
    if not _check_rate_limit(client_ip):
        return JSONResponse(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            content={
                "success": False,
                "message": "Too many inquiries sent. Please wait a few minutes before trying again.",
            },
        )

    errors = _validate_payload(payload)
    if errors:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={
                "success": False,
                "message": "Validation failed. Please correct the fields.",
                "errors": errors,
            },
        )

    load_dotenv(BASE_DIR / ".env", override=True)
    api_key = os.getenv("RESEND_API_KEY", "").strip()
    if not api_key or api_key in ("your_api_key", "your_resend_api_key_here"):
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={
                "success": False,
                "message": "Email delivery service is not configured. Set a valid RESEND_API_KEY in .env.",
            },
        )

    task = send_contact_email_task.delay(
        name=payload.name.strip(),
        email=payload.email.strip(),
        subject=payload.subject.strip(),
        message=payload.message.strip(),
        project_type=(payload.projectType or "General Inquiry").strip(),
    )

    return JSONResponse(
        status_code=status.HTTP_202_ACCEPTED,
        content={
            "success": True,
            "message": "MESSAGE SENT SUCCESSFULLY.",
            "id": task.id,
            "queued": True,
        },
    )


@app.get("/api/contact/status/{task_id}")
def get_task_status(task_id: str):
    if not celery_app.conf.result_backend:
        return {"task_id": task_id, "status": "RESULT_BACKEND_DISABLED"}
    result = celery_app.AsyncResult(task_id)
    return {"task_id": task_id, "status": result.status}
