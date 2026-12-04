# Nikhil Kumar · Portfolio

My personal site, built with React, Vite and Tailwind.

It started out as a React front end on a Django REST API hosted on Render.
The free Render backend slept after 15 minutes, so the first visitor often
waited up to a minute. I moved everything the page needs into the front end.
It's now a static build on Hostinger that loads instantly and has no server
to keep alive.

## Layout

```
portfolio-frontend/      the site
  src/data/              all the content: profile, brand (home page words),
                         projects, skills, experience, education
  src/components/site/   the page sections and layout
  public/                photo, resume, icons, .htaccess for Hostinger
portfolio-backend/       the old Django API (no longer deployed, kept for reference)
```

To change what the site says, edit the files in `src/data/`. Nothing else
needs to change.

## Running it locally

```bash
cd portfolio-frontend
npm install
npm run dev        # http://localhost:3000
```

The contact form and the GitHub section both talk to outside services
(Web3Forms and the GitHub API) straight from the browser, so they work the
same locally as in production.

## Deploying

`npm run package` builds the site into `portfolio-upload.zip`, ready to
upload. The full Hostinger steps are in [DEPLOY.md](DEPLOY.md).

## Stack

React 18 · Vite 5 · Tailwind CSS · Framer Motion · React Router

License: MIT
