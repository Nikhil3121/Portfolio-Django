"""Seed the portfolio with Nikhil's real projects.

Idempotent — re-running updates the existing rows instead of duplicating them,
so this is safe to call from the Render release step on every deploy.

    python manage.py seed_projects

The same list is mirrored in the frontend at
`portfolio-frontend/src/data/fallbackProjects.js` so the Projects section still
renders while the free-tier backend is cold-starting. Keep the two in sync.
"""

from django.core.management.base import BaseCommand

from apps.projects.models import Project

PROJECTS = [
    {
        'slug': 'retailos',
        'title': 'RetailOS',
        'subtitle': 'Multi-store retail POS, inventory and CRM platform',
        'category': 'ecommerce',
        'accent_color': '#4F8CFF',
        'is_featured': True,
        'order': 1,
        'description': (
            'A production-grade retail operating system built solo — cashier-first billing with '
            'GST tax splits, an offline-first bill queue that replays safely over unreliable Wi-Fi, '
            'per-staff sales attribution, and a bulk SMS/WhatsApp/Email campaign engine. FastAPI '
            'backend, React 19 + TypeScript desktop client in Electron, and a mobile app.'
        ),
        'long_description': (
            'RetailOS is what a shop actually needs on the counter, rather than a generic admin '
            'panel: billing is cashier-first, keyboard-driven, and handles GST tax splits and '
            'credit-due tracking as first-class concerns.\n\n'
            'The interesting engineering problem is that retail Wi-Fi is unreliable and a till '
            'cannot stop selling when the network drops. Bills are queued offline and replayed '
            'idempotently once connectivity returns, so a retry can never double-charge a customer '
            'or double-decrement stock.\n\n'
            'Around the till sits the rest of the business: multi-store inventory with stock counts '
            'and transfers, purchase and supplier management with payables, per-staff salesperson '
            'attribution feeding commission and performance rollups, loyalty and rewards, coupons '
            'and price lists, expenses, and an audit log. Admin accounts are protected with TOTP '
            'two-factor auth. A campaign engine pushes bulk SMS, WhatsApp and email against six '
            'customer-segmentation presets.\n\n'
            'The backend is FastAPI with SQLAlchemy 2 and Pydantic v2 on PostgreSQL, fully async, '
            'with schema evolution managed through Alembic. The desktop client is React 19 and '
            'TypeScript packaged with Electron; there is a React Native mobile client alongside it.'
        ),
        'tech_stack': [
            'FastAPI', 'SQLAlchemy 2', 'Pydantic v2', 'Alembic', 'PostgreSQL',
            'React 19', 'TypeScript', 'Electron', 'React Native', 'Tailwind CSS',
            'JWT', 'TOTP 2FA', 'Docker', 'pytest',
        ],
        'metrics': [
            '35 API modules',
            '29 migrations',
            '93 TSX components',
            '3 clients',
            'Offline-first billing',
            'TOTP 2FA',
        ],
        'features': [
            'Cashier-first billing with GST tax splits and credit-due tracking',
            'Offline-first bill queue with idempotent replay — a retry never double-charges',
            'Multi-store inventory with stock counts, transfers and reorder intelligence',
            'Per-staff salesperson attribution driving commission and performance rollups',
            'Bulk SMS / WhatsApp / Email campaigns across six segmentation presets',
            'Loyalty, rewards, coupons and price lists',
            'Purchasing, suppliers, payables and expense tracking',
            'TOTP two-factor authentication on admin accounts, plus a full audit log',
            'Electron desktop client and a React Native mobile app on one FastAPI backend',
        ],
        'github_url': 'https://github.com/Nikhil3121/RetailOS',
        'demo_url': '',
    },
    {
        'slug': 'retail-cognitive-os',
        'title': 'Retail Cognitive OS',
        'subtitle': 'Offline-first retail intelligence — zero AI APIs',
        'category': 'ai_ml',
        'accent_color': '#00D9FF',
        'is_featured': True,
        'order': 2,
        'description': (
            'A retail analytics platform that runs its entire intelligence layer locally — '
            'no LLM APIs, no cloud inference, no keys. Forecasting, segmentation and anomaly '
            'detection are built on scikit-learn, NumPy and SciPy, so a store owner can run it '
            'on their own hardware and their data never leaves the building.'
        ),
        'long_description': (
            'Retail Cognitive OS is a four-surface product built around one Django REST core: a React + Vite '
            'web console, an Electron desktop shell, an Expo mobile client, and the ASGI backend that '
            'serves them all.\n\n'
            'The defining constraint is that it ships with zero external AI dependencies. Every '
            'prediction — demand forecasting, customer churn scoring, basket association rules, revenue '
            'anomaly detection, stock-cover projection — is computed by a local ML engine written '
            'against scikit-learn, NumPy, SciPy and plain statistics. There is no OpenAI or Anthropic '
            'call anywhere in the intelligence path, which means the platform runs air-gapped and costs '
            'nothing per query.\n\n'
            'It is loaded with a real apparel catalogue rather than generated demo data: 9,189 SKUs '
            'across 11 categories and 537 brands, imported through a dedicated ingestion engine with '
            'its own validation and de-duplication pass. The catalogue analyzer is deliberately honest '
            'about its limits — analyses that require transaction history report themselves as '
            'unavailable instead of estimating a number the data cannot support.\n\n'
            'Auth is SimpleJWT with email as the username field, the backend runs on Daphne/ASGI, and '
            'the mobile client shares the same token flow as the web console.'
        ),
        'tech_stack': [
            'Django', 'Django REST Framework', 'React', 'Vite', 'Electron',
            'React Native', 'Expo', 'scikit-learn', 'NumPy', 'SciPy',
            'Daphne / ASGI', 'SimpleJWT', 'SQLite', 'Tailwind CSS',
        ],
        'metrics': [
            '9,189 SKUs',
            '537 brands',
            '11 categories',
            '4 client surfaces',
            'Zero AI API calls',
            '137/137 API tests',
        ],
        'features': [
            'Local ML engine — forecasting, churn, basket rules, anomaly detection, no external API',
            'Catalogue analyzer that reports unavailable analyses instead of guessing',
            'Bulk CSV import engine with validation, de-duplication and dry-run preview',
            'Predictive analytics dashboard with stock-cover and demand projection',
            'Multi-organisation model with per-org scoping on every analytics endpoint',
            'Electron desktop shell and Expo mobile client on a shared JWT session',
            'Conversational assistant answering catalogue questions from local data only',
            'ASGI/Daphne backend for concurrent long-running analysis requests',
        ],
        'github_url': '',
        'demo_url': '',
    },
    {
        'slug': 'lifthire',
        'title': 'LiftHire',
        'subtitle': 'Hiring and professional network platform',
        'category': 'other',
        'accent_color': '#7B2FFF',
        'is_featured': True,
        'order': 3,
        'description': (
            'A full hiring platform with the social layer attached — job posting and discovery, '
            'applicant tracking, a professional feed, direct messaging, connections and notifications, '
            'built on Django REST with a React front end.'
        ),
        'long_description': (
            'LiftHire treats recruitment as a network problem rather than a job-board problem. The '
            'Django backend is split into focused apps — accounts, jobs, feed, network, messaging, '
            'notifications and a shared core — each owning its own models and API surface.\n\n'
            'On top of that sits a React + Vite client covering the full product: landing and marketing '
            'pages, authentication, a candidate dashboard, job listing and detail views, a post-a-job '
            'flow for employers, a professional feed, a connections graph, threaded messaging, a '
            'notification centre, profile management, and a freelancer marketplace — alongside the '
            'pricing, enterprise, careers, blog and legal pages a real product needs to ship.\n\n'
            'The frontend uses Mock Service Worker for API mocking, which let the UI be built and '
            'demoed independently of backend readiness.'
        ),
        'tech_stack': [
            'Django', 'Django REST Framework', 'React', 'Vite',
            'Framer Motion', 'Tailwind CSS', 'Axios', 'MSW', 'SQLite',
        ],
        'metrics': [
            '7 Django apps',
            '23 React pages',
            'Messaging + feed',
            'Full ATS flow',
        ],
        'features': [
            'Job posting, search and application tracking end to end',
            'Professional feed with posts and engagement',
            'Connection graph and network discovery',
            'Threaded direct messaging between candidates and employers',
            'Notification centre wired across jobs, network and messaging',
            'Separate candidate, employer and freelancer experiences',
            'Full marketing and legal surface — pricing, enterprise, careers, blog, terms',
        ],
        'github_url': '',
        'demo_url': '',
    },
    {
        'slug': 'omniscreen-ai-assistant',
        'title': 'OmniScreen AI Assistant',
        'subtitle': 'Privacy-aware multimodal desktop companion',
        'category': 'ai_ml',
        'accent_color': '#FF2D78',
        'is_featured': True,
        'order': 4,
        'description': (
            'A floating desktop AI companion that sees your screen, hears your voice and reads your '
            'files — but only what you explicitly permit. Runs against any OpenAI-compatible endpoint, '
            'including fully local models via Ollama or LM Studio.'
        ),
        'long_description': (
            'OmniScreen is a frameless, always-on-top PyQt6 widget that sits over whatever you are '
            'working in and answers questions about it in text and speech.\n\n'
            'The architecture is a permission-gated event bus. Sensors — screen capture via mss with '
            'Tesseract OCR, browser tab detection through window-title parsing, and microphone '
            'speech-to-text — all publish through a central bus, and none of them run until the user '
            'grants that specific capability. Captured text passes through a regex redaction stage '
            'before it is ever sent to a model.\n\n'
            'Because the LLM client targets the OpenAI-compatible interface rather than a specific '
            'vendor, pointing it at a local Ollama or vLLM server keeps the whole loop on-device. '
            'Conversation memory lives in SQLite with the recent N turns injected into each prompt, and '
            'a plugin layer lets new capabilities register without touching the core.'
        ),
        'tech_stack': [
            'Python', 'PyQt6', 'Tesseract OCR', 'mss', 'SQLite',
            'pyttsx3', 'Whisper', 'pypdf', 'python-docx', 'Ollama / LM Studio',
        ],
        'metrics': [
            'Opt-in sensors',
            'Local LLM ready',
            'Voice in + out',
            'On-device memory',
        ],
        'features': [
            'Frameless always-on-top widget — draggable, resizable, position persists',
            'Screen OCR with regex redaction applied before anything leaves the machine',
            'Browser tab awareness across Chrome, Edge, Firefox, Brave and Arc',
            'Speech-to-text input and text-to-speech replies',
            'File attachments — PDF, DOCX, plain text and images via OCR',
            'Vendor-neutral LLM client; point it at Ollama, LM Studio or vLLM to stay offline',
            'SQLite conversation memory with recent-turn context injection',
            'Explicit per-capability permission model and a plugin registry',
        ],
        'github_url': '',
        'demo_url': '',
    },
    {
        'slug': 'sr-vr-virtual-realm',
        'title': 'SR-VR Virtual Realm',
        'subtitle': 'Gesture-controlled FPS — your hand is the controller',
        'category': 'ai_ml',
        'accent_color': '#FFB020',
        'is_featured': True,
        'order': 5,
        'description': (
            'A first-person arcade shooter played entirely with your hand in front of a webcam. Point '
            'to aim, pinch to fire, fist to reload. Pure Python — every visual is drawn procedurally '
            'and every sound is synthesized at runtime, so it ships with zero asset files.'
        ),
        'long_description': (
            'SR-VR turns a webcam into an aiming device. MediaPipe hand landmarks drive the crosshair, '
            'and a five-gesture vocabulary — including a two-handed special attack — replaces mouse and '
            'keyboard entirely.\n\n'
            'The hard problem in a camera-controlled shooter is that raw landmark data is jittery, and '
            'naive smoothing trades precision for lag. SR-VR runs the cursor through a One Euro Filter '
            'with an adaptive sensitivity curve, so the aim stays steady when your hand is still and '
            'stays responsive when you flick. Webcam capture runs on its own thread to keep frames '
            'fresh when the render loop is under load.\n\n'
            'The rest is arcade depth: 4 weapons with distinct recoil curves, 7 enemy types including 3 '
            'boss variants, 7 drop-able power-ups, a 10-item between-wave shop, 4 game modes, '
            'multi-kill callouts, achievements and a daily challenge seed.\n\n'
            'Nothing is loaded from disk. Muzzle flash, blood, shell ejection, smoke and damage numbers '
            'are drawn procedurally; gunshots are synthesized as layered sub-bass, mid crack and high '
            'tail, panned in stereo by enemy position. An AR mode using MediaPipe Selfie Segmentation '
            'renders enemies behind the player silhouette.'
        ),
        'tech_stack': [
            'Python', 'OpenCV', 'MediaPipe', 'Pygame', 'NumPy', 'pyttsx3',
        ],
        'metrics': [
            '4 weapons',
            '7 enemy types',
            '4 game modes',
            'Zero asset files',
        ],
        'features': [
            'One Euro Filter aim smoothing with an adaptive sensitivity curve',
            'Five-gesture vocabulary including a two-handed special attack',
            'Threaded webcam capture so tracking stays fresh under render load',
            'Per-weapon recoil patterns, hit-stop frames and headshot slow motion',
            'Procedural particles — muzzle flash, blood, shells, smoke, damage numbers',
            'Runtime-synthesized layered audio with stereo panning by enemy position',
            'AR body-occlusion mode via MediaPipe Selfie Segmentation',
            'Achievements, persistent saves and a daily challenge seed',
        ],
        'github_url': 'https://github.com/Nikhil3121/SR-VR-Virtual-Realm',
        'demo_url': '',
    },
    {
        'slug': 'diginex-media',
        'title': 'Diginex Media',
        'subtitle': 'AI marketing site with a graceful-degradation chatbot',
        'category': 'other',
        'accent_color': '#22D3A7',
        'is_featured': False,
        'order': 6,
        'description': (
            'A full-stack marketing site for an AI digital-marketing agency, fronted by an '
            '"Ask Diginex" chatbot that answers from an LLM when a key is configured and falls back to '
            'rule-based replies when it is not — so the widget never breaks in a demo.'
        ),
        'long_description': (
            'Diginex Media pairs a React + Vite + Tailwind marketing front end with a Django REST '
            'backend exposing three endpoints: chat, contact and health.\n\n'
            'The chatbot is the interesting part. Rather than hard-failing without an API key, the '
            'backend detects the missing configuration and routes to a rule-based responder instead, so '
            'the widget stays functional in local development, in CI, and in front of a client who has '
            'not paid for inference yet. Every exchange is logged to a ChatLog model and contact '
            'submissions to ContactSubmission, both browsable from Django admin.\n\n'
            'The front end covers the full agency pitch — hero, capability grid, a traditional-vs-AI '
            'comparison, problem/solution framing, case studies, testimonials, FAQ and contact — and is '
            'responsive across mobile, tablet and desktop.'
        ),
        'tech_stack': [
            'React', 'Vite', 'Tailwind CSS', 'Django',
            'Django REST Framework', 'OpenAI API', 'SQLite',
        ],
        'metrics': [
            '3 REST endpoints',
            'Zero-key fallback',
            'Fully responsive',
            'Admin-logged chats',
        ],
        'features': [
            'Ask Diginex AI chat widget with rule-based fallback when no key is present',
            'Chat and contact submissions persisted and reviewable in Django admin',
            'Health endpoint for uptime monitoring',
            'Full agency narrative — capabilities, case studies, testimonials, FAQ',
            'Responsive across mobile, tablet and desktop',
        ],
        'github_url': '',
        'demo_url': '',
    },
]


class Command(BaseCommand):
    help = 'Create or update the portfolio project entries. Safe to re-run.'

    def handle(self, *args, **options):
        created_count = 0
        updated_count = 0

        for entry in PROJECTS:
            defaults = {k: v for k, v in entry.items() if k != 'slug'}
            defaults['is_published'] = True
            _, created = Project.objects.update_or_create(
                slug=entry['slug'],
                defaults=defaults,
            )
            if created:
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f"  + created  {entry['slug']}"))
            else:
                updated_count += 1
                self.stdout.write(f"  ~ updated  {entry['slug']}")

        self.stdout.write(
            self.style.SUCCESS(
                f'\nDone. {created_count} created, {updated_count} updated, '
                f'{Project.objects.count()} projects total.'
            )
        )
