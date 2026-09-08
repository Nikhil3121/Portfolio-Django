// Client-side mirror of the seeded project list so the Projects section never
// sits empty — the free-tier backend sleeps after ~15 minutes idle and takes
// up to a minute to cold-start, and the API call times out at 12s.
//
// Source of truth is the Django seed command:
//   portfolio-backend/apps/projects/management/commands/seed_projects.py
// Edit there first, then mirror here. The frontend always prefers live API
// data and only falls back to this list when the call fails or returns empty.

export const fallbackProjects = [
  {
    id: 'retail-cognitive-os',
    slug: 'retail-cognitive-os',
    title: 'JR Retail OS',
    subtitle: 'Retail Cognitive OS — offline-first retail intelligence',
    description:
      'A retail analytics platform that runs its entire intelligence layer locally — no LLM APIs, no cloud inference, no keys. Forecasting, segmentation and anomaly detection are built on scikit-learn, NumPy and SciPy, so a store owner can run it on their own hardware and their data never leaves the building.',
    category: 'ai_ml',
    tech_stack: [
      'Django',
      'Django REST Framework',
      'React',
      'Vite',
      'Electron',
      'React Native',
      'Expo',
      'scikit-learn',
      'NumPy',
      'SciPy',
      'Daphne / ASGI',
      'SimpleJWT',
      'SQLite',
      'Tailwind CSS',
    ],
    metrics: ['9,189 SKUs', '537 brands', '11 categories', '4 client surfaces'],
    github_url: '',
    demo_url: '',
    accent_color: '#00D9FF',
    is_featured: true,
  },
  {
    id: 'lifthire',
    slug: 'lifthire',
    title: 'LiftHire',
    subtitle: 'Hiring and professional network platform',
    description:
      'A full hiring platform with the social layer attached — job posting and discovery, applicant tracking, a professional feed, direct messaging, connections and notifications, built on Django REST with a React front end.',
    category: 'other',
    tech_stack: [
      'Django',
      'Django REST Framework',
      'React',
      'Vite',
      'Framer Motion',
      'Tailwind CSS',
      'Axios',
      'MSW',
      'SQLite',
    ],
    metrics: ['7 Django apps', '23 React pages', 'Messaging + feed', 'Full ATS flow'],
    github_url: '',
    demo_url: '',
    accent_color: '#7B2FFF',
    is_featured: true,
  },
  {
    id: 'omniscreen-ai-assistant',
    slug: 'omniscreen-ai-assistant',
    title: 'OmniScreen AI Assistant',
    subtitle: 'Privacy-aware multimodal desktop companion',
    description:
      'A floating desktop AI companion that sees your screen, hears your voice and reads your files — but only what you explicitly permit. Runs against any OpenAI-compatible endpoint, including fully local models via Ollama or LM Studio.',
    category: 'ai_ml',
    tech_stack: [
      'Python',
      'PyQt6',
      'Tesseract OCR',
      'mss',
      'SQLite',
      'pyttsx3',
      'Whisper',
      'pypdf',
      'python-docx',
      'Ollama / LM Studio',
    ],
    metrics: ['Opt-in sensors', 'Local LLM ready', 'Voice in + out', 'On-device memory'],
    github_url: '',
    demo_url: '',
    accent_color: '#FF2D78',
    is_featured: true,
  },
  {
    id: 'sr-vr-virtual-realm',
    slug: 'sr-vr-virtual-realm',
    title: 'SR-VR Virtual Realm',
    subtitle: 'Gesture-controlled FPS — your hand is the controller',
    description:
      'A first-person arcade shooter played entirely with your hand in front of a webcam. Point to aim, pinch to fire, fist to reload. Pure Python — every visual is drawn procedurally and every sound is synthesized at runtime, so it ships with zero asset files.',
    category: 'ai_ml',
    tech_stack: ['Python', 'OpenCV', 'MediaPipe', 'Pygame', 'NumPy', 'pyttsx3'],
    metrics: ['4 weapons', '7 enemy types', '4 game modes', 'Zero asset files'],
    github_url: 'https://github.com/Nikhil3121/SR-VR-Virtual-Realm',
    demo_url: '',
    accent_color: '#FFB020',
    is_featured: true,
  },
  {
    id: 'diginex-media',
    slug: 'diginex-media',
    title: 'Diginex Media',
    subtitle: 'AI marketing site with a graceful-degradation chatbot',
    description:
      'A full-stack marketing site for an AI digital-marketing agency, fronted by an "Ask Diginex" chatbot that answers from an LLM when a key is configured and falls back to rule-based replies when it is not — so the widget never breaks in a demo.',
    category: 'other',
    tech_stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Django',
      'Django REST Framework',
      'OpenAI API',
      'SQLite',
    ],
    metrics: ['3 REST endpoints', 'Zero-key fallback', 'Fully responsive', 'Admin-logged chats'],
    github_url: '',
    demo_url: '',
    accent_color: '#22D3A7',
    is_featured: false,
  },
  {
    id: 'portfolio-platform',
    slug: 'portfolio-platform',
    title: 'Developer Portfolio Platform',
    subtitle: 'This site — React + Django + DRF',
    description:
      'A full-stack personal portfolio with a real Django REST backend, JWT-protected admin, and a React + Vite frontend with Framer Motion animations.',
    category: 'devtools',
    tech_stack: ['React', 'Django', 'DRF', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    metrics: [],
    github_url: 'https://github.com/Nikhil3121/Portfolio-Django',
    demo_url: '',
    accent_color: '#00D9FF',
    is_featured: false,
  },
]

export default fallbackProjects
