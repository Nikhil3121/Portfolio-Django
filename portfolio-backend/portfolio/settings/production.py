import dj_database_url

from .base import *  # noqa: F401,F403

DEBUG = False

# Crash loud on missing required env (better than silent 400s).
SECRET_KEY = config('SECRET_KEY')

ALLOWED_HOSTS = [h.strip() for h in config('ALLOWED_HOSTS', default='').split(',') if h.strip()]

# Render assigns the service hostname only after the first deploy, so trust it
# automatically — otherwise the very first boot crashes before you can learn the
# URL you were supposed to configure.
_render_host = config('RENDER_EXTERNAL_HOSTNAME', default='')
if _render_host and _render_host not in ALLOWED_HOSTS:
    ALLOWED_HOSTS.append(_render_host)

if not ALLOWED_HOSTS:
    raise RuntimeError('ALLOWED_HOSTS env var must be set in production.')

# DATABASE_URL is provided by Render/Railway/Heroku automatically.
DATABASES = {
    'default': dj_database_url.config(
        default=config('DATABASE_URL'),
        conn_max_age=600,
        ssl_require=True,
    ),
}

CORS_ALLOWED_ORIGINS = [
    o.strip() for o in config('CORS_ALLOWED_ORIGINS', default='').split(',') if o.strip()
]

# Vercel gives every branch and every commit its own preview domain. Listing them
# is impossible, so match the project's preview subdomains by pattern instead.
# Set VERCEL_PROJECT_SLUG to the project name, e.g. 'nikhil-portfolio'.
_vercel_slug = config('VERCEL_PROJECT_SLUG', default='')
if _vercel_slug:
    CORS_ALLOWED_ORIGIN_REGEXES = [
        rf'^https://{_vercel_slug}-[a-z0-9-]+\.vercel\.app$',
    ]

CSRF_TRUSTED_ORIGINS = list(CORS_ALLOWED_ORIGINS)
if _render_host:
    CSRF_TRUSTED_ORIGINS.append(f'https://{_render_host}')

# Use Redis if available, fall back to local memory so the app still boots.
_redis_url = config('REDIS_URL', default='')
if _redis_url:
    CACHES = {
        'default': {
            'BACKEND': 'django.core.cache.backends.redis.RedisCache',
            'LOCATION': _redis_url,
        }
    }
else:
    CACHES = {
        'default': {
            'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
        }
    }

# Security
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
SECURE_HSTS_SECONDS = 31_536_000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_BROWSER_XSS_FILTER = True

# Email
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = config('EMAIL_HOST', default='smtp.gmail.com')
EMAIL_PORT = config('EMAIL_PORT', default=587, cast=int)
EMAIL_USE_TLS = True
EMAIL_HOST_USER = config('EMAIL_HOST_USER', default='')
EMAIL_HOST_PASSWORD = config('EMAIL_HOST_PASSWORD', default='')
DEFAULT_FROM_EMAIL = config('DEFAULT_FROM_EMAIL', default='')
