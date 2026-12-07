import type { IncomingMessage, ServerResponse } from "http";
import { Resend } from "resend";

// Simple in-memory rate limiting: 5 submissions per 10 minutes per IP
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequestCounts = new Map<string, { count: number; resetAt: number }>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  projectType?: string;
  message: string;
  honeypot?: string; // Bot protection
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateContactPayload(data: Partial<ContactPayload>): ValidationResult {
  const errors: Record<string, string> = {};

  // Honeypot check
  if (data.honeypot && data.honeypot.trim().length > 0) {
    errors.honeypot = "Spam detected.";
    return { isValid: false, errors };
  }

  // Name validation
  if (!data.name || typeof data.name !== "string" || data.name.trim().length < 2) {
    errors.name = "Full name is required (at least 2 characters).";
  } else if (data.name.trim().length > 100) {
    errors.name = "Name must not exceed 100 characters.";
  }

  // Email validation
  if (!data.email || typeof data.email !== "string" || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "A valid email address is required.";
  } else if (data.email.trim().length > 200) {
    errors.email = "Email must not exceed 200 characters.";
  }

  // Subject validation
  if (!data.subject || typeof data.subject !== "string" || data.subject.trim().length < 2) {
    errors.subject = "Subject is required (at least 2 characters).";
  } else if (data.subject.trim().length > 200) {
    errors.subject = "Subject must not exceed 200 characters.";
  }

  // Message validation
  if (!data.message || typeof data.message !== "string" || data.message.trim().length < 5) {
    errors.message = "Message is required (at least 5 characters).";
  } else if (data.message.trim().length > 5000) {
    errors.message = "Message must not exceed 5000 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = ipRequestCounts.get(ip);

  if (!record || now > record.resetAt) {
    ipRequestCounts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }

  record.count += 1;
  return true;
}

function sanitize(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function handleContactSubmission(
  payload: Partial<ContactPayload>,
  clientIp = "127.0.0.1"
): Promise<{ status: number; body: { success: boolean; message: string; id?: string; errors?: Record<string, string> } }> {
  // 1. Rate Limiting Check
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        success: false,
        message: "Too many inquiries sent from this IP. Please wait a few minutes before trying again.",
      },
    };
  }

  // 2. Server-side Validation
  const validation = validateContactPayload(payload);
  if (!validation.isValid) {
    return {
      status: 400,
      body: {
        success: false,
        message: "Validation failed. Please correct the fields.",
        errors: validation.errors,
      },
    };
  }

  const { name, email, subject, message, projectType } = payload as ContactPayload;

  // 2.5 Optional Python Celery Task Queue Dispatch
  const celeryApiUrl = process.env.CELERY_API_URL?.trim().replace(/\/+$/, "");
  if (celeryApiUrl) {
    try {
      const response = await fetch(`${celeryApiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          projectType: projectType?.trim() || "General Inquiry",
          message: message.trim(),
          honeypot: "",
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        detail?: string;
        id?: string;
        errors?: Record<string, string>;
      };
      return {
        status: response.status,
        body: {
          success: Boolean(data.success),
          message:
            data.message ||
            data.detail ||
            (response.ok ? "MESSAGE SENT SUCCESSFULLY." : "MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN."),
          id: data.id,
          errors: data.errors,
        },
      };
    } catch (err: unknown) {
      console.error("[Celery API Dispatch Error]:", err);
      return {
        status: 503,
        body: {
          success: false,
          message: "Background task queue service is unavailable.",
        },
      };
    }
  }

  // 3. Environment Variables
  const apiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_EMAIL || "2023pecai442@gmail.com";
  // Resend default verified testing sender is onboarding@resend.dev unless a custom domain is verified
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || apiKey === "your_api_key" || apiKey === "your_resend_api_key_here") {
    console.error("[Email Error] RESEND_API_KEY is not configured or is a placeholder.");
    return {
      status: 503,
      body: {
        success: false,
        message: "Email delivery service is currently not configured (missing RESEND_API_KEY).",
      },
    };
  }

  // 4. Construct Email Templates
  const cleanName = sanitize(name.trim());
  const cleanEmail = sanitize(email.trim());
  const cleanSubject = sanitize(subject.trim());
  const cleanProjectType = projectType ? sanitize(projectType.trim()) : "General Inquiry";
  const cleanMessage = sanitize(message.trim());

  const textBody = `
NEW PORTFOLIO INQUIRY
=========================================
Sender:       ${name.trim()}
Email:        ${email.trim()}
Subject:      ${subject.trim()}
Project Type: ${projectType ? projectType.trim() : "General Inquiry"}
Timestamp:    ${new Date().toISOString()}

MESSAGE:
-----------------------------------------
${message.trim()}
=========================================
`;

  const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0c0c0c; color: #f5f5f5; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background-color: #141414; border: 1px solid #262626; padding: 32px; }
    .header { border-bottom: 2px solid #ffffff; padding-bottom: 16px; margin-bottom: 24px; }
    .header h1 { font-size: 20px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; margin: 0; color: #ffffff; }
    .header p { font-size: 11px; font-family: monospace; color: #a3a3a3; margin: 4px 0 0 0; text-transform: uppercase; }
    .meta-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px; }
    .meta-table td { padding: 8px 12px; border-bottom: 1px solid #262626; }
    .meta-table .label { font-family: monospace; text-transform: uppercase; color: #a3a3a3; width: 130px; font-size: 11px; }
    .meta-table .val { color: #ffffff; font-weight: 500; }
    .message-box { background-color: #0c0c0c; border: 1px solid #262626; padding: 18px; margin-top: 16px; }
    .message-box h3 { margin: 0 0 10px 0; font-size: 11px; font-family: monospace; text-transform: uppercase; color: #a3a3a3; }
    .message-content { font-size: 14px; line-height: 1.6; color: #e5e5e5; white-space: pre-wrap; margin: 0; }
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #262626; font-size: 11px; font-family: monospace; color: #737373; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Portfolio Inquiry</h1>
      <p>Submitted via Manikandan Senthil Portfolio</p>
    </div>

    <table class="meta-table">
      <tr>
        <td class="label">Sender Name</td>
        <td class="val">${cleanName}</td>
      </tr>
      <tr>
        <td class="label">Sender Email</td>
        <td class="val"><a href="mailto:${cleanEmail}" style="color: #ffffff;">${cleanEmail}</a></td>
      </tr>
      <tr>
        <td class="label">Subject</td>
        <td class="val">${cleanSubject}</td>
      </tr>
      <tr>
        <td class="label">Project Scope</td>
        <td class="val">${cleanProjectType}</td>
      </tr>
      <tr>
        <td class="label">Received At</td>
        <td class="val">${new Date().toUTCString()}</td>
      </tr>
    </table>

    <div class="message-box">
      <h3>Message Content</h3>
      <p class="message-content">${cleanMessage}</p>
    </div>

    <div class="footer">
      This message was sent through the real-time contact form on your video editing portfolio. Reply directly to this email to reach ${cleanName}.
    </div>
  </div>
</body>
</html>
`;

  // 5. Send via Resend
  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: email.trim(),
      subject: `[Portfolio Inquiry] ${subject.trim()} — ${name.trim()}`,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      console.error("[Resend API Error]:", error);
      return {
        status: 500,
        body: {
          success: false,
          message: error.message || "Email provider failed to accept the message.",
        },
      };
    }

    return {
      status: 200,
      body: {
        success: true,
        message: "MESSAGE SENT SUCCESSFULLY.",
        id: data?.id,
      },
    };
  } catch (err: unknown) {
    console.error("[Email Dispatch Exception]:", err);
    const errorMessage = err instanceof Error ? err.message : "Internal error occurred while dispatching email.";
    return {
      status: 500,
      body: {
        success: false,
        message: errorMessage,
      },
    };
  }
}

// Serverless Handler export (compatible with Vercel/Netlify functions at /api/contact)
export default async function handler(
  req: IncomingMessage & { body?: unknown; query?: Record<string, string | string[]> },
  res: ServerResponse
) {
  // CORS Headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ success: false, message: "Method Not Allowed. Use POST." }));
    return;
  }

  // Parse Body if not parsed
  let body: unknown = req.body;
  if (!body) {
    try {
      const buffers: Buffer[] = [];
      for await (const chunk of req) {
        buffers.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
      }
      const dataStr = Buffer.concat(buffers).toString();
      body = JSON.parse(dataStr);
    } catch {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ success: false, message: "Invalid JSON request body." }));
      return;
    }
  }

  const clientIp =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "127.0.0.1";

  const result = await handleContactSubmission(body as Partial<ContactPayload>, clientIp);

  res.statusCode = result.status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(result.body));
}
