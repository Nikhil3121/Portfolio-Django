# Deploying the portfolio to Render

One blueprint deploys all three services: the React static site, the Django API,
and Postgres. All free.

---

## 1. Push

```bash
git push origin main
```

## 2. Create the blueprint

<https://dashboard.render.com> → **New** → **Blueprint** → pick
`Nikhil3121/Portfolio-Django` → **Connect**.

Render reads `render.yaml` and prompts for these:

| Variable | Service | Value |
|---|---|---|
| `VITE_API_URL` | frontend | `https://placeholder.onrender.com/api` — real value in step 4 |
| `CORS_ALLOWED_ORIGINS` | backend | `https://placeholder.onrender.com` — real value in step 4 |
| `DJANGO_SUPERUSER_USERNAME` | backend | your admin username |
| `DJANGO_SUPERUSER_EMAIL` | backend | your email |
| `DJANGO_SUPERUSER_PASSWORD` | backend | a strong password |

The two URLs are a chicken-and-egg: neither service has a hostname until it
deploys. Placeholders are fine — the first deploy still succeeds, and the site
shows the bundled fallback project list in the meantime.

**Apply**. First build takes 5–10 minutes (the backend compiles Python wheels).

## 3. Grab both URLs

From the Render dashboard:

- frontend → `https://portfolio-frontend-XXXX.onrender.com`
- backend → `https://portfolio-backend-XXXX.onrender.com`

Render appends a random suffix when a name is already taken, so read the actual
URLs rather than assuming.

## 4. Swap the placeholders

**Backend** service → Environment:

```
CORS_ALLOWED_ORIGINS = https://portfolio-frontend-XXXX.onrender.com
```

No trailing slash. Save — it redeploys itself.

**Frontend** service → Environment:

```
VITE_API_URL = https://portfolio-backend-XXXX.onrender.com/api
```

Include `/api`, no trailing slash. Save, then **Manual Deploy → Clear build
cache & deploy**. Vite bakes env vars into the bundle at build time, so a
rebuild is mandatory — saving the variable alone changes nothing.

## 5. Verify

- `https://<backend>/api/projects/` lists five projects
- `https://<backend>/admin/` accepts the superuser login
- Frontend Projects section shows five projects, filters work
- `https://<frontend>/projects/retail-cognitive-os` loads on a **hard refresh**
  (that's the `routes` rewrite doing its job)
- DevTools → Network: API calls hit the backend URL with no CORS errors

---

## Free-tier behaviour worth knowing

**The backend sleeps after ~15 minutes idle.** First request after that takes
30–60s to wake it. The frontend's API timeout is 12s, so a cold visitor sees the
bundled fallback project list rather than a spinner or an error — which is why
`src/data/fallbackProjects.js` exists and must stay in sync with the seed
command. The static site never sleeps, so the page itself is always instant.

To kill cold starts: upgrade the backend to Starter (~$7/mo), or ping
`/api/projects/` on a schedule.

**Render's free Postgres is time-limited** — check the expiry on the plan page
when you create it. When it lapses, create a new database, point `DATABASE_URL`
at it, and redeploy: `build.sh` re-seeds the projects automatically. Only
contact-form submissions would be lost.

**Uploaded files do not survive a redeploy.** The free disk is ephemeral, so
anything in `MEDIA_ROOT` — project thumbnails, an uploaded resume — is wiped on
each deploy. The project cards don't depend on thumbnails. For a downloadable
resume, commit the PDF under `portfolio-frontend/public/` and link it
statically, or add S3/Cloudinary storage.

---

## Changing project content later

- **Django admin** (`/admin/projects/project/`) for one-off edits. Beware: the
  next deploy runs `seed_projects`, which overwrites the five seeded rows from
  code. Projects you *add* in admin are untouched.
- **`seed_projects.py`** for anything permanent. Edit
  `portfolio-backend/apps/projects/management/commands/seed_projects.py`, mirror
  the change into `portfolio-frontend/src/data/fallbackProjects.js`, and push.

Adding GitHub links: a card only renders the GitHub icon when `github_url` is
set. Right now only SR-VR Virtual Realm has one. Push the other repos and fill
the URLs into **both** files.

---

## Prefer Vercel for the frontend?

Still works. Import the repo at <https://vercel.com/new> with **Root Directory**
`portfolio-frontend` — `portfolio-frontend/vercel.json` handles the SPA rewrite.
Set `VITE_API_URL` there instead, add the Vercel URL to the backend's
`CORS_ALLOWED_ORIGINS`, and delete the `portfolio-frontend` service from
`render.yaml`. To let Vercel's per-commit preview URLs through CORS, set
`VERCEL_PROJECT_SLUG` on the backend to your Vercel project name.
