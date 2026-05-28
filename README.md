# Nikhil Kumar — Portfolio

A full-stack personal portfolio built with **React + Vite** on the frontend and **Django REST Framework** on the backend.

- Frontend deployed on Vercel (planned)
- Backend deployed on Render (planned)
- Single source of truth for personal info in [`portfolio-frontend/src/data/profile.js`](portfolio-frontend/src/data/profile.js) — edit one file to rebrand the whole site

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Django](https://img.shields.io/badge/Django-5.0-092E20?logo=django)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)

---

## What's inside

| | |
|---|---|
| **Hero + About + Skills** | Pulled from `src/data/*` — no fake metrics, no fake credentials |
| **Experience + Education** | Real entries only (one real internship + BCA/MCA at GNIOT) |
| **Projects** | Loaded from `/api/projects/` (Django admin); falls back to a single honest local entry if the API is empty |
| **GitHub Dashboard** | Live data via backend proxy at `/api/accounts/github/stats/`, cached 1h |
| **Interactive Terminal** | Modal terminal with `help`, `about`, `skills`, `experience`, `education`, `contact`, `social` commands |
| **AI Assistant** | Optional GPT-3.5 chat via `/api/accounts/ai/chat/`; rate-limited to 10/min and falls back to canned answers when no `OPENAI_API_KEY` is set |
| **Contact** | Rate-limited contact form (`/api/contact/`) + optional email notification |
| **SEO** | Per-page `<title>`, Open Graph + Twitter cards, JSON-LD Person schema, sitemap.xml, robots.txt, manifest.json |

---

## Local setup

### Prerequisites
- Node.js 18+
- Python 3.11+
- SQLite (built-in) for dev, or PostgreSQL if you'd prefer

### Frontend

```bash
cd portfolio-frontend
npm install
cp .env.example .env.local       # set VITE_API_URL if not localhost
npm run dev                      # http://localhost:3000
```

### Backend

```bash
cd portfolio-backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env             # edit values
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver       # http://localhost:8000
```

Useful URLs while developing:
- Admin: http://localhost:8000/admin
- API docs (Swagger): http://localhost:8000/api/docs/
- Live API root: http://localhost:8000/api/

---

## API endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/projects/` | GET | List published projects |
| `/api/projects/{slug}/` | GET | Project details |
| `/api/projects/featured/` | GET | Featured projects |
| `/api/contact/` | POST | Send contact message (5/min) |
| `/api/accounts/ai/chat/` | POST | AI assistant chat (10/min) |
| `/api/accounts/github/stats/` | GET | Live GitHub stats (cached 1h) |
| `/api/accounts/resume/` | GET | Active resume URL |
| `/api/auth/token/` | POST | JWT login |
| `/api/docs/` | GET | Swagger UI |

---

## Customization checklist

To make this portfolio yours:

1. **`portfolio-frontend/src/data/profile.js`** — name, contact, social, bio, tagline, SEO
2. **`portfolio-frontend/src/data/experience.js`** — work history
3. **`portfolio-frontend/src/data/education.js`** — degrees / institutions
4. **`portfolio-frontend/src/data/skills.js`** — tech you actually use
5. **`portfolio-frontend/public/resume.pdf`** — drop your real resume here (replaces the placeholder)
6. **`portfolio-backend/apps/accounts/views.py`** — update `_build_system_prompt()` and `GITHUB_USERNAME` if you fork
7. **Django admin** at `/admin/projects/project/` — add your real projects

That's it. The frontend re-renders everything from these files.

---

## Deployment

### Frontend → Vercel

```bash
cd portfolio-frontend
npm run build
```

1. Push the repo to GitHub
2. Import at https://vercel.com/new
3. Set `VITE_API_URL=https://your-backend.onrender.com/api`
4. Deploy

### Backend → Render

1. Create a new Web Service from this repo, root: `portfolio-backend`
2. **Build command:** `pip install -r requirements.txt && python manage.py collectstatic --no-input && python manage.py migrate`
3. **Start command:** `gunicorn portfolio.wsgi:application`
4. **Environment variables:**
   - `DJANGO_SETTINGS_MODULE=portfolio.settings.production`
   - `SECRET_KEY=<50-char random string>`
   - `DATABASE_URL=<auto-set by Render Postgres add-on>`
   - `ALLOWED_HOSTS=your-app.onrender.com`
   - `CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app`
   - `OPENAI_API_KEY=<optional>`
   - `DEFAULT_FROM_EMAIL=<your email>`

---

## Tech stack

**Frontend** — React 18 · Vite 5 · Tailwind CSS · Framer Motion · Three.js (lazy-loaded, desktop only) · tsParticles (lazy-loaded) · Zustand · Axios

**Backend** — Django 5 · Django REST Framework · Simple JWT · drf-spectacular (Swagger) · django-cors-headers · python-decouple · dj-database-url · WhiteNoise · django-admin-interface · `requests` for the GitHub proxy

---

## License

MIT — feel free to use, fork, and adapt.
