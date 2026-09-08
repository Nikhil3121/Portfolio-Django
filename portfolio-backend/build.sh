#!/usr/bin/env bash
# Render build step. Runs on every deploy.
# `set -o errexit` so a failed migration fails the deploy instead of shipping
# a half-migrated database.
set -o errexit

pip install --upgrade pip
pip install -r requirements.txt

python manage.py collectstatic --no-input
python manage.py migrate

# Idempotent — safe on every deploy, and it repopulates automatically if the
# free-tier database is ever recreated.
python manage.py seed_projects

# Only runs when the DJANGO_SUPERUSER_* env vars are set; already-exists is not
# a build failure.
if [ -n "$DJANGO_SUPERUSER_USERNAME" ] && [ -n "$DJANGO_SUPERUSER_PASSWORD" ]; then
  python manage.py createsuperuser --no-input || echo "Superuser already exists — skipping."
fi
