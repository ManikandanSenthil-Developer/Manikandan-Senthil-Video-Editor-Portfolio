import html
import logging
import os
import re
from datetime import datetime, timezone
from pathlib import Path

import resend
from dotenv import load_dotenv

from backend.celery_app import celery_app

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

logger = logging.getLogger(__name__)


def _strip_control_chars(value: str) -> str:
    return re.sub(r"[\r\n\t\x00]+", " ", value).strip()


@celery_app.task(
    bind=True,
    name="portfolio.send_contact_email",
    max_retries=3,
    default_retry_delay=30,
)
def send_contact_email_task(
    self,
    name: str,
    email: str,
    subject: str,
    message: str,
    project_type: str = "General Inquiry",
) -> dict:
    """Send a Start a Project inquiry email asynchronously via Resend."""
    load_dotenv(BASE_DIR / ".env", override=True)
    api_key = os.getenv("RESEND_API_KEY", "").strip()
    recipient_email = os.getenv("CONTACT_EMAIL", "2023pecai442@gmail.com").strip()
    from_email = os.getenv(
        "CONTACT_FROM_EMAIL", "Portfolio Contact <onboarding@resend.dev>"
    ).strip()

    if not api_key or api_key in ("your_api_key", "your_resend_api_key_here"):
        raise RuntimeError(
            "RESEND_API_KEY is missing or still set to a placeholder value."
        )

    safe_name = _strip_control_chars(name)
    safe_email = _strip_control_chars(email)
    safe_subject = _strip_control_chars(subject)
    safe_project_type = _strip_control_chars(project_type or "General Inquiry")
    clean_message = message.strip()

    esc_name = html.escape(safe_name)
    esc_email = html.escape(safe_email)
    esc_subject = html.escape(safe_subject)
    esc_project_type = html.escape(safe_project_type)
    esc_message = html.escape(clean_message)

    now_utc = datetime.now(timezone.utc)

    text_body = (
        "NEW PORTFOLIO INQUIRY\n"
        "=========================================\n"
        f"Sender:       {safe_name}\n"
        f"Email:        {safe_email}\n"
        f"Subject:      {safe_subject}\n"
        f"Project Type: {safe_project_type}\n"
        f"Timestamp:    {now_utc.isoformat()}\n\n"
        "MESSAGE:\n"
        "-----------------------------------------\n"
        f"{clean_message}\n"
        "=========================================\n"
    )

    html_body = f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0c0c0c; color: #f5f5f5; margin: 0; padding: 24px; }}
    .container {{ max-width: 600px; margin: 0 auto; background-color: #141414; border: 1px solid #262626; padding: 32px; }}
    .header {{ border-bottom: 2px solid #ffffff; padding-bottom: 16px; margin-bottom: 24px; }}
    .header h1 {{ font-size: 20px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; margin: 0; color: #ffffff; }}
    .header p {{ font-size: 11px; font-family: monospace; color: #a3a3a3; margin: 4px 0 0 0; text-transform: uppercase; }}
    .meta-table {{ width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px; }}
    .meta-table td {{ padding: 8px 12px; border-bottom: 1px solid #262626; }}
    .meta-table .label {{ font-family: monospace; text-transform: uppercase; color: #a3a3a3; width: 130px; font-size: 11px; }}
    .meta-table .val {{ color: #ffffff; font-weight: 500; }}
    .message-box {{ background-color: #0c0c0c; border: 1px solid #262626; padding: 18px; margin-top: 16px; }}
    .message-box h3 {{ margin: 0 0 10px 0; font-size: 11px; font-family: monospace; text-transform: uppercase; color: #a3a3a3; }}
    .message-content {{ font-size: 14px; line-height: 1.6; color: #e5e5e5; white-space: pre-wrap; margin: 0; }}
    .footer {{ margin-top: 32px; padding-top: 16px; border-top: 1px solid #262626; font-size: 11px; font-family: monospace; color: #737373; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Portfolio Inquiry</h1>
      <p>Queued via Celery · Manikandan Senthil Portfolio</p>
    </div>

    <table class="meta-table">
      <tr>
        <td class="label">Sender Name</td>
        <td class="val">{esc_name}</td>
      </tr>
      <tr>
        <td class="label">Sender Email</td>
        <td class="val"><a href="mailto:{esc_email}" style="color: #ffffff;">{esc_email}</a></td>
      </tr>
      <tr>
        <td class="label">Subject</td>
        <td class="val">{esc_subject}</td>
      </tr>
      <tr>
        <td class="label">Project Scope</td>
        <td class="val">{esc_project_type}</td>
      </tr>
      <tr>
        <td class="label">Received At</td>
        <td class="val">{now_utc.strftime("%a, %d %b %Y %H:%M:%S GMT")}</td>
      </tr>
    </table>

    <div class="message-box">
      <h3>Message Content</h3>
      <p class="message-content">{esc_message}</p>
    </div>

    <div class="footer">
      Dispatched asynchronously via Celery worker. Reply directly to reach {esc_name}.
    </div>
  </div>
</body>
</html>"""

    resend.api_key = api_key
    try:
        response = resend.Emails.send(
            {
                "from": from_email,
                "to": [recipient_email],
                "reply_to": safe_email,
                "subject": f"[Portfolio Inquiry] {safe_subject} — {safe_name}",
                "text": text_body,
                "html": html_body,
            }
        )
        email_id = response.get("id") if isinstance(response, dict) else getattr(response, "id", None)
        logger.info("Contact email delivered via Celery task=%s resend_id=%s", self.request.id, email_id)
        return {"status": "sent", "resend_id": email_id}
    except Exception as exc:
        logger.exception("Failed sending contact email in Celery task=%s", self.request.id)
        raise self.retry(exc=exc)
