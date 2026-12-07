# Manikandan Senthil — Video Editing Portfolio Documentation

A comprehensive technical and editorial overview of the **Manikandan Senthil** video-editing portfolio web application, designed in a **Swiss Minimalism + Modern Web Brutalism** aesthetic and backed by an asynchronous **Python Celery + Resend** inquiry pipeline.

---

## 1. Project Overview

- **Owner / Creator**: Manikandan Senthil (`Video Editor & Visual Storyteller`)
- **Purpose**: Showcase video-editing projects, showreel highlights, post-production software stack, genuine creator collaborations, and provide a real-time contact/project-inquiry channel.
- **Recipient Email**: `2023pecai442@gmail.com`
- **Social Channels**:
  - LinkedIn: `https://www.linkedin.com/in/manikandansenthil2005/` (`in/manikandansenthil2005`)
  - Instagram: `https://www.instagram.com/zackyroar/` (`@zackyroar`)
- **Design Language**: Monochromatic obsidian dark palette (`hsl(0, 0%, 4%)`), warm off-white foreground (`hsl(0, 0%, 95%)`), zero border-radius (`0px`), hairline `1px` borders, editorial display typography (`Space Grotesk`), body typography (`Inter`), and monospace metadata (`JetBrains Mono`).

---

## 2. Technology Stack

### Frontend
- **Framework**: React `18.3.1` with TypeScript (`5.8.3`)
- **Bundler / Dev Server**: Vite `5.4.19` (`@vitejs/plugin-react-swc`)
- **Routing**: `react-router-dom` `6.30.1` (`/` -> `Index`, `*` -> `NotFound`)
- **Styling**: Tailwind CSS `3.4.17`, `tailwindcss-animate`, custom CSS tokens in `src/index.css`
- **UI Primitives & Icons**: `lucide-react`, `sonner` (toast notifications), shadcn/ui (`@radix-ui/*`)
- **State / Data**: `@tanstack/react-query`, React `useState` / `useEffect` / `useRef`

### Backend & Email Pipeline
- **Node/Serverless Bridge**: `api/contact.ts` (Vite dev middleware in `vite.config.ts`, standalone Node server in `server.js`, and Vercel/Netlify-compatible default export)
- **Python API Producer**: FastAPI (`fastapi`) + Uvicorn (`uvicorn`) in `backend/app.py`
- **Task Queue**: Python Celery (`celery>=5.4.0`) in `backend/celery_app.py` and `backend/tasks.py`
- **Brokers Supported**:
  - Local zero-dependency SQLite broker/backend (`sqla+sqlite:///backend/celery_broker.db` & `db+sqlite:///backend/celery_results.db` via `SQLAlchemy`)
  - Redis (`redis://localhost:6379/0`) via `CELERY_BROKER_URL`
- **Email Provider**: Resend (`resend` JS SDK `^6.38.0` and Python `resend>=2.0.0`)

---

## 3. Directory & File Structure

```text
portfolio_VId-main/
├── api/
│   └── contact.ts                  # Node/serverless POST /api/contact handler & Celery proxy
├── backend/
│   ├── __init__.py                 # Python package marker
│   ├── app.py                      # FastAPI producer (/api/contact, /api/health, /api/contact/status/{id})
│   ├── celery_app.py               # Celery app, serializer, and broker/backend config
│   ├── tasks.py                    # Celery task (portfolio.send_contact_email) via Resend
│   └── requirements.txt            # Python backend dependencies
├── public/
│   ├── favicon.svg                 # Custom brutalist "MS" SVG favicon
│   ├── favicon.jpeg                # Fallback icon
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── hero-bg.jpg             # Legacy unused asset
│   ├── components/
│   │   ├── ui/                     # shadcn/ui Radix components
│   │   ├── About.tsx               # Creative methods, software stack, collaboration timeline
│   │   ├── Contact.tsx             # Inquiry form, validation, honeypot, copy email, social links
│   │   ├── Footer.tsx              # Minimal footer with section links & scroll-to-top
│   │   ├── Hero.tsx                # Opening editorial headline, intro, spec bar, CTAs
│   │   ├── Navbar.tsx              # Sticky header + responsive mobile menu
│   │   ├── NavLink.tsx             # Legacy router link wrapper (unused)
│   │   ├── ParticleField.tsx       # Subtle monochrome square particle canvas overlay
│   │   ├── Portfolio.tsx           # Filterable Selected Work grid + 16:9 YouTube modal player
│   │   ├── Preloader.tsx           # No-op component (preloader delay removed)
│   │   ├── Showreel.tsx            # Primary 16:9 showreel player with 3 switchable reels
│   │   └── Testimonials.tsx        # 3-column creator endorsements
│   ├── hooks/                      # Custom hooks (use-mobile, use-toast)
│   ├── lib/utils.ts                # Tailwind class merge helper (cn)
│   ├── pages/
│   │   ├── Index.tsx               # Main portfolio page assembling all sections + ParticleField
│   │   └── NotFound.tsx            # 404 fallback route
│   ├── App.tsx                     # Root providers (QueryClient, Tooltip, Toaster, Sonner, Router)
│   ├── index.css                   # Design tokens, zero-radius rules, reduced-motion support
│   └── main.tsx                    # React DOM entry point
├── .env                            # Local environment variables (gitignored)
├── .env.example                    # Template environment variables
├── .gitignore                      # Ignores node_modules, dist, .env*, Python caches, Celery DBs
├── index.html                      # HTML shell, Google Fonts, OG/Twitter metadata, SVG favicon
├── package.json                    # NPM dependencies and scripts (dev, build, lint, preview)
├── server.js                       # Standalone Node HTTP server for dist/ + /api/contact
├── tailwind.config.ts              # Custom font families (Inter, Space Grotesk, JetBrains Mono) & zero-radius
├── tsconfig.json / tsconfig.*.json # TypeScript project configuration
└── vite.config.ts                  # Vite config, /api/contact dev middleware, Celery auto-starter
```

---

## 4. Visual Identity & Design System

| Token / Rule | Implementation |
| :--- | :--- |
| **Background** | `hsl(0 0% 4%)` (`--background`), `bg-neutral-950`, `bg-black` alternating sections |
| **Foreground** | `hsl(0 0% 95%)` (`--foreground`), muted text `hsl(0 0% 60%)` / `text-neutral-400` |
| **Border & Shape** | `border-radius: 0 !important;` globally in `src/index.css` and `tailwind.config.ts`; `1px` borders (`hsl(0 0% 18%)`) |
| **Display Font** | `Space Grotesk` (`editorial-title`: uppercase, `-0.04em` tracking, `0.95` line-height) |
| **Body Font** | `Inter` (`font-sans`, antialiased) |
| **Metadata Font** | `JetBrains Mono` (`mono-tag`: `0.75rem`, uppercase, `0.08em` tracking) |
| **Ambient Particles** | `ParticleField.tsx`: crisp `1.5px`–`2px` white squares (`0.1`–`0.26` alpha) with hairline links (`0.055` alpha), gentle cursor nudge, and automatic disable under `prefers-reduced-motion: reduce` |
| **Accessibility** | `@media (prefers-reduced-motion: reduce)` disables CSS transitions/animations and canvas motion; keyboard & ARIA attributes on video triggers and modals |

---

## 5. Page Sections & Content Inventory

### A. Navigation (`src/components/Navbar.tsx`)
- Sticky top bar (`z-50`) with brand mark (`MANIKANDAN SENTHIL`).
- Navigation links: `HOME` (`#home`), `SHOWREEL` (`#showreel`), `WORK` (`#work`), `ABOUT` (`#about`), `CONTACT` (`#contact`), plus a `Get In Touch` CTA and mobile drawer.

### B. Hero (`src/components/Hero.tsx`)
- Headline: **`Precision cuts. Cinematic pace.`**
- Direct introduction for Manikandan Senthil, action buttons (`Watch Showreel`, `View Work`), and a 4-column spec strip (`Discipline`, `Primary Tools`, `Focus Areas`, `Location`).

### C. Featured Editing Showreel (`src/components/Showreel.tsx`)
- Strict `16:9` (`aspect-video`) player mounted on-demand when clicked (no autoplay audio on page load).
- Includes loading indicator, poster fallback on image error, `Reset View` toggle, and direct YouTube external link.
- Three switchable showcase reels:
  1. **UI Animation & Tech Explainer** — YouTube ID `vwt3JXfPd1U` (Client: Thoufiq M)
  2. **Fast-Paced Creator Storytelling** — YouTube ID `0Srv1e7fxv4` (Client: Independent Creator)
  3. **Tech Narrative & AI Breakdown** — YouTube ID `cl9Zw55DVro` (Client: Thoufiq M)

### D. Selected Work Archive (`src/components/Portfolio.tsx`)
- Category filters: `ALL`, `TECH & MOTION`, `EXPLAINER & TUTORIAL`, `STORYTELLING`.
- Clicking any project card opens a keyboard-accessible modal (`Escape` or backdrop click to close, background scroll-locked) with an embedded YouTube player and production metadata.
- **Catalogued Projects**:
  1. `01` — **Framer UI & Motion Systems** (`Tech & Motion`, Client: Thoufiq M, Tools: Premiere Pro, After Effects, ID: `vwt3JXfPd1U`)
  2. `02` — **RPA Career Roadmap 2025** (`Explainer & Tutorial`, Client: Thoufiq M, Tools: Premiere Pro, Photoshop, ID: `3_3m4T6oouQ`)
  3. `03` — **5 AI Productivity Workflows** (`Tech & Motion`, Client: Thoufiq M, Tools: Premiere Pro, After Effects, ID: `cl9Zw55DVro`)
  4. `04` — **Daily Productivity System** (`Storytelling`, Client: Independent Creator, Tools: Premiere Pro, DaVinci Resolve, ID: `0Srv1e7fxv4`)
  5. `05` — **JavaScript Fundamentals Visualized** (`Explainer & Tutorial`, Client: Tech Education, Tools: Premiere Pro, After Effects, ID: `dzuj6fSzI74`)
  6. `06` — **AI Business Model Commentary** (`Storytelling`, Client: Thoufiq M, Tools: Premiere Pro, Photoshop, ID: `L6VhM-9wEHo`)
- Thumbnails are hosted on Cloudinary (`res.cloudinary.com/dzjfcasrl/...`) and lazy-loaded.

### E. About, Tools & Collaborations (`src/components/About.tsx`)
- **Creative Principles**:
  1. Retention-Engineered Pacing
  2. Motion Typography & UI Callouts
  3. Auditory Punctuation
- **Production Software**:
  - **Adobe Premiere Pro** — Primary NLE
  - **Adobe After Effects** — Motion Graphics & VFX
  - **DaVinci Resolve** — Color Grading & Finishing
  - **Adobe Photoshop** — Visual Assets & Compositing
- **Client Collaboration Timeline**:
  - `2025` — **Hareesh Rajendren** (Freelance Video Editor)
  - `2024` — **Naresh Speaks** (Freelance Video Editor)
  - `2023` — **Thoufiq M** (Video Editor)

### F. Creator Feedback (`src/components/Testimonials.tsx`)
- Three-column editorial quote grid featuring endorsements from **Mohammed Thoufiq**, **Hareesh Rajendren**, and **Naresh Speaks**.

### G. Contact / Start a Project (`src/components/Contact.tsx`)
- **Left Column**: Direct email (`2023pecai442@gmail.com`) with one-click copy to clipboard + direct links to LinkedIn, Instagram, and email.
- **Right Column**: Project Inquiry form (`Full Name *`, `Email Address *`, `Subject *`, `Project Type`, `Message Details *`, and hidden `honeypot` field).
- **Submission States**:
  - Default: `Send Inquiry`
  - Submitting: `SENDING...` (inputs and button disabled to block duplicate submissions)
  - Success: `MESSAGE SENT SUCCESSFULLY.` banner, toast notification, form fields cleared
  - Error: `MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.` banner preserving user input

---

## 6. Contact Form & Celery Architecture

```text
[ React Contact Form (Contact.tsx) ]
        │  POST /api/contact (JSON)
        ▼
[ Vite Dev Middleware (vite.config.ts) / Node Server (server.js) / Serverless ]
        │  handleContactSubmission (api/contact.ts)
        ├─► If CELERY_API_URL is set:
        │       POST http://127.0.0.1:8001/api/contact
        │               │
        │               ▼
        │       [ FastAPI Producer (backend/app.py) ]
        │         • Rate limiting (5 req / 10 min / IP)
        │         • Field & honeypot validation
        │         • send_contact_email_task.delay(...)
        │               │
        │               ▼
        │       [ Broker (SQLite by default, or Redis) ]
        │               │
        │               ▼
        │       [ Celery Worker (backend/tasks.py) ]
        │         • Retries up to 3x on transient errors
        │         • Sends HTML + plain-text email via Resend
        │         • Delivers to 2023pecai442@gmail.com (Reply-To: visitor)
        │
        └─► If CELERY_API_URL is unset:
                Direct server-side dispatch via Resend JS SDK (api/contact.ts)
```

### Validation & Spam Protection
- **Client & Server Validation**:
  - `name`: required, `2`–`100` characters
  - `email`: required, regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, max `200` characters
  - `subject`: required, `2`–`200` characters
  - `message`: required, `5`–`5000` characters
  - `honeypot`: hidden off-screen input; non-empty values are rejected
- **Rate Limiting**: In-memory per-IP limit of **5 requests per 10 minutes** (`HTTP 429`) in both `api/contact.ts` and `backend/app.py`.
- **Sanitization**: HTML entities escaped (`sanitize()` in `api/contact.ts`, `html.escape()` in `backend/tasks.py`) and control characters stripped from subject/name/email headers in `backend/tasks.py`.

---

## 7. Environment Variables

Configure `.env` (see `.env.example` for template):

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Private Resend API key (server-side only) | `re_...` |
| `CONTACT_EMAIL` | Destination inbox for contact inquiries | `2023pecai442@gmail.com` |
| `CONTACT_FROM_EMAIL` | Verified sender address in Resend | `Portfolio Contact <onboarding@resend.dev>` |
| `CELERY_API_URL` | URL of FastAPI Celery producer (`api/contact.ts` forwards here when set) | `http://127.0.0.1:8001` |
| `CELERY_BROKER_URL` | Celery broker URL (optional; leave empty for SQLite) | `redis://localhost:6379/0` or empty |
| `CELERY_RESULT_BACKEND` | Celery result backend URL (optional) | `redis://localhost:6379/0` or empty |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins for `backend/app.py` | `http://localhost:8080,http://127.0.0.1:8080` |
| `PORT` | Port for standalone `server.js` | `8080` |

---

## 8. Setup & Run Instructions

### Prerequisites
- **Node.js** (v18+ / tested on v24.20.0) & **npm**
- **Python** (3.11+) & **pip**

### 1. Install Dependencies
```powershell
npm install
pip install -r backend/requirements.txt
```

### 2. Configure `.env`
Set a real `RESEND_API_KEY` in `.env`:
```env
RESEND_API_KEY=re_your_actual_key_here
CONTACT_EMAIL=2023pecai442@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
CELERY_API_URL=http://127.0.0.1:8001
```

### 3. Run in Development
```powershell
npm run dev
```
- Starts the Vite dev server on port `8080` (`http://127.0.0.1:8080`).
- `vite.config.ts` automatically loads `.env` (`override: true`) and spawns:
  - FastAPI producer: `python -m uvicorn backend.app:app --host 127.0.0.1 --port 8001`
  - Celery worker (Windows solo pool): `python -m celery -A backend.celery_app worker --loglevel=info --pool=solo`

*(To run the backend services manually instead, execute those two commands in separate terminals.)*

### 4. Production Build & Verification
```powershell
npm run lint
npm run build
```
- Built static output goes to `dist/`.
- Run standalone Node production server (serves `dist/` + `/api/contact`):
  ```powershell
  node server.js
  ```

---

## 9. Deployment & Hardening Notes

- **Serverless Deployment (Vercel / Netlify)**:
  - `api/contact.ts` exports a standard Node serverless `handler(req, res)`.
  - In serverless-only deployments without a persistent Python worker, leave `CELERY_API_URL` unset in hosting environment variables so `api/contact.ts` sends directly through the Resend Node SDK, or deploy `backend/` separately (with Redis as `CELERY_BROKER_URL`) and point `CELERY_API_URL` to it.
- **Security Hardening Recommendations**:
  - Add a strict request body byte limit (e.g., 32 KB) and `try/catch` around `new URL(...)` + `path.resolve` containment checks in `server.js` before exposing `server.js` directly to public traffic.
  - Restrict `Access-Control-Allow-Origin` in `api/contact.ts` from `*` to your production domain.
  - Replace the in-memory `Map` rate limiter with a persistent store (e.g., Redis) or bot challenge (e.g., Cloudflare Turnstile) for multi-instance production scaling.
