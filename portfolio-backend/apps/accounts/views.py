import logging
from collections import Counter
from datetime import datetime, timedelta, timezone

import requests
from django.conf import settings
from django.core.cache import cache
from rest_framework import serializers, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from .models import Resume

log = logging.getLogger(__name__)


# ---------- Resume ----------

class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = ['id', 'title', 'file', 'uploaded_at']


class ResumeView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        resume = Resume.objects.filter(is_active=True).first()
        if resume:
            return Response({'url': request.build_absolute_uri(resume.file.url)})
        return Response({'url': None})


# ---------- AI assistant ----------

class AIChatThrottle(AnonRateThrottle):
    """Anonymous users are limited to 10 AI requests per minute.

    Prevents abuse of the OpenAI bill and crude prompt-injection retries.
    """
    rate = '10/min'


VALID_ROLES = {'user', 'assistant'}


def _build_system_prompt() -> str:
    """Centralized system prompt — the single source of truth for the AI's
    persona. Keep this aligned with src/data/profile.js on the frontend.
    """
    return (
        "You are Nikhil Kumar's portfolio assistant. Answer questions about "
        "Nikhil professionally, concisely, and truthfully.\n\n"
        "Facts about Nikhil (do not embellish):\n"
        "- Full Stack Developer and MCA student at GNIOT (2025-2027); BCA from "
        "  the same institution (2022-2025, GPA 7.1/10).\n"
        "- Based in Noida, India.\n"
        "- One professional role so far: Web Developer at Mentorica Technology "
        "  Pvt. Ltd., Gurgaon (Apr-Oct 2024), working with Python, Django, React "
        "  and SQL. Cut page load times by 50% and lifted user engagement by 20%.\n"
        "- Primary stack: Python, Django, Django REST Framework, FastAPI, "
        "  SQLAlchemy 2, React, TypeScript, Tailwind CSS, PostgreSQL.\n"
        "- Flagship project: RetailOS, a multi-store retail POS/inventory/CRM "
        "  platform (FastAPI + React 19 + Electron) at github.com/Nikhil3121/RetailOS.\n"
        "- Certification: MERN Stack Developer.\n"
        "- Open to internships, full-time roles, and freelance work.\n"
        "- Contact: infonik3121@gmail.com  |  github.com/Nikhil3121\n\n"
        "Rules:\n"
        "- Reply in 1-3 sentences.\n"
        "- Never invent achievements, certifications, or experience he does not have.\n"
        "- If asked about something you do not know, say you are not sure and "
        "  recommend emailing him directly."
    )


class AIView(APIView):
    """POST /api/accounts/ai/chat/

    Body: { "message": str, "history": [{role, content}, ...] }
    - Rate limited to 10 req/min per anonymous IP.
    - History roles are validated to prevent system-prompt injection.
    - Falls back to a safe canned response when OpenAI is unreachable.
    """

    permission_classes = [AllowAny]
    throttle_classes = [AIChatThrottle]

    def post(self, request):
        message = (request.data.get('message') or '').strip()
        if not message:
            return Response(
                {'response': 'Please ask a question.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if len(message) > 800:
            return Response(
                {'response': 'Please keep your question under 800 characters.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        raw_history = request.data.get('history') or []
        sanitized_history = []
        if isinstance(raw_history, list):
            for entry in raw_history[-6:]:
                if not isinstance(entry, dict):
                    continue
                role = entry.get('role')
                content = entry.get('content')
                if role in VALID_ROLES and isinstance(content, str):
                    sanitized_history.append(
                        {'role': role, 'content': content[:1000]}
                    )

        api_key = getattr(settings, 'OPENAI_API_KEY', '')
        if not api_key:
            return Response({'response': self._fallback(message)})

        try:
            from openai import OpenAI
            client = OpenAI(api_key=api_key)
            messages = [{'role': 'system', 'content': _build_system_prompt()}]
            messages.extend(sanitized_history)
            messages.append({'role': 'user', 'content': message})

            response = client.chat.completions.create(
                model='gpt-3.5-turbo',
                messages=messages,
                max_tokens=180,
                temperature=0.5,
            )
            return Response({'response': response.choices[0].message.content})
        except Exception as exc:
            log.warning('AI chat failed: %s', exc)
            return Response({'response': self._fallback(message)})

    @staticmethod
    def _fallback(message: str) -> str:
        m = message.lower()
        if any(k in m for k in ('skill', 'stack', 'tech')):
            return (
                "Nikhil's main stack is Python/Django on the backend and "
                "React/Tailwind on the frontend, with PostgreSQL for data."
            )
        if any(k in m for k in ('hire', 'available', 'open', 'work', 'job')):
            return (
                "Yes — Nikhil is open to internships, full-time and freelance "
                "work. Reach him at infonik3121@gmail.com."
            )
        if any(k in m for k in ('contact', 'email', 'reach')):
            return (
                "You can reach Nikhil at infonik3121@gmail.com or on GitHub "
                "(@Nikhil3121)."
            )
        if any(k in m for k in ('education', 'mca', 'bca', 'study')):
            return (
                "Nikhil is pursuing his MCA at GNIOT (2025-2027) after "
                "completing his BCA there (2022-2025, GPA 7.1)."
            )
        return (
            "Nikhil is a Full Stack Developer (Django + React) and MCA "
            "student in Noida, India. Ask about his skills, experience, "
            "education, or how to get in touch."
        )


# ---------- GitHub stats proxy ----------

GITHUB_USERNAME = 'Nikhil3121'
# v2 — payload shape changed (languages / activity added). Bumping the key
# stops a cached v1 response from being served to a frontend expecting v2.
GITHUB_CACHE_KEY = f'github:stats:v2:{GITHUB_USERNAME}'
GITHUB_CACHE_TTL = 60 * 60  # 1 hour


class GitHubStatsThrottle(AnonRateThrottle):
    rate = '60/min'


class GitHubStatsView(APIView):
    """GET /api/accounts/github/stats/

    Proxies live GitHub data so we never ship fake numbers. Cached for 1h to
    stay well under the unauthenticated GitHub rate limit (60/hr per IP).
    """

    permission_classes = [AllowAny]
    throttle_classes = [GitHubStatsThrottle]

    def get(self, request):
        cached = cache.get(GITHUB_CACHE_KEY)
        if cached:
            return Response(cached)

        try:
            resp = requests.get(
                f'https://api.github.com/users/{GITHUB_USERNAME}',
                timeout=4,
                headers={'Accept': 'application/vnd.github+json'},
            )
            resp.raise_for_status()
            data = resp.json()
        except Exception as exc:
            log.warning('GitHub stats fetch failed: %s', exc)
            return Response(
                {'error': 'github_unavailable'},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        account_age_years = None
        if data.get('created_at'):
            try:
                created = datetime.fromisoformat(data['created_at'].replace('Z', '+00:00'))
                account_age_years = max(1, int((datetime.now(created.tzinfo) - created).days / 365))
            except ValueError:
                pass

        result = {
            'login': data.get('login'),
            'name': data.get('name'),
            'bio': data.get('bio'),
            'avatar_url': data.get('avatar_url'),
            'html_url': data.get('html_url'),
            'public_repos': data.get('public_repos', 0),
            'followers': data.get('followers', 0),
            'following': data.get('following', 0),
            'account_age_years': account_age_years,
        }
        result.update(self._repo_stats())

        cache.set(GITHUB_CACHE_KEY, result, GITHUB_CACHE_TTL)
        return Response(result)

    def _repo_stats(self):
        """Derive language mix and recent activity from the repo list.

        Degrades to empty values rather than failing the whole response — the
        profile numbers above are still worth serving on their own.
        """
        empty = {
            'total_stars': 0,
            'languages': [],
            'active_last_year': 0,
            'recent_repos': [],
        }

        try:
            resp = requests.get(
                f'https://api.github.com/users/{GITHUB_USERNAME}/repos',
                timeout=6,
                headers={'Accept': 'application/vnd.github+json'},
                params={'per_page': 100, 'sort': 'pushed', 'type': 'owner'},
            )
            resp.raise_for_status()
            repos = resp.json()
        except Exception as exc:
            log.warning('GitHub repo fetch failed: %s', exc)
            return empty

        if not isinstance(repos, list):
            return empty

        repos = [r for r in repos if not r.get('fork')]
        cutoff = datetime.now(timezone.utc) - timedelta(days=365)

        def pushed_at(repo):
            raw = repo.get('pushed_at')
            if not raw:
                return None
            try:
                return datetime.fromisoformat(raw.replace('Z', '+00:00'))
            except ValueError:
                return None

        counts = Counter(r['language'] for r in repos if r.get('language'))
        total_classified = sum(counts.values())

        return {
            'total_stars': sum(r.get('stargazers_count', 0) for r in repos),
            'languages': [
                {
                    'name': name,
                    'count': count,
                    'percent': round(count / total_classified * 100),
                }
                for name, count in counts.most_common(6)
            ],
            'active_last_year': sum(
                1 for r in repos if (p := pushed_at(r)) and p >= cutoff
            ),
            'recent_repos': [
                {
                    'name': r.get('name'),
                    'description': r.get('description') or '',
                    'language': r.get('language'),
                    'html_url': r.get('html_url'),
                    'pushed_at': r.get('pushed_at'),
                    'stars': r.get('stargazers_count', 0),
                }
                for r in repos[:4]
            ],
        }
