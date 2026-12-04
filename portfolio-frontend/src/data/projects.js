// Every project shown on the site, in page order.
//
// The home page uses kind, headline and summary: what the business gets.
// The /projects/:slug page also shows description, long_description,
// features, metrics and tech_stack: how it was built.
//
// To add a screenshot, put it in public/work/ and set image: '/work/name.jpg'.
// Only set github_url for public repos; a private one shows visitors a 404.
// (RetailOS: add https://github.com/Nikhil3121/RetailOS back once it's public.)

export const projects = [
  {
    "slug": "retailos",
    "title": "RetailOS",
    "kind": "Retail software · Built solo",
    "headline": "A billing counter that keeps selling when the Wi‑Fi drops.",
    "summary": "Point of sale, stock across stores, staff commissions and customer campaigns in one system, with desktop and mobile apps on one backend.",
    "subtitle": "Multi-store retail POS, inventory and CRM platform",
    "category": "ecommerce",
    "description": "A production-grade retail operating system built solo — cashier-first billing with GST tax splits, an offline-first bill queue that replays safely over unreliable Wi‑Fi, per-staff sales attribution, and a bulk SMS/WhatsApp/Email campaign engine. FastAPI backend, React 19 + TypeScript desktop client in Electron, and a mobile app.",
    "long_description": "RetailOS is what a shop actually needs on the counter, rather than a generic admin panel: billing is cashier-first, keyboard-driven, and handles GST tax splits and credit-due tracking as first-class concerns.\n\nThe interesting engineering problem is that retail Wi‑Fi is unreliable and a till cannot stop selling when the network drops. Bills are queued offline and replayed idempotently once connectivity returns, so a retry can never double-charge a customer or double-decrement stock.\n\nAround the till sits the rest of the business: multi-store inventory with stock counts and transfers, purchase and supplier management with payables, per-staff salesperson attribution feeding commission and performance rollups, loyalty and rewards, coupons and price lists, expenses, and an audit log. Admin accounts are protected with TOTP two-factor auth. A campaign engine pushes bulk SMS, WhatsApp and email against six customer-segmentation presets.\n\nThe backend is FastAPI with SQLAlchemy 2 and Pydantic v2 on PostgreSQL, fully async, with schema evolution managed through Alembic. The desktop client is React 19 and TypeScript packaged with Electron; there is a React Native mobile client alongside it.",
    "features": [
      "Cashier-first billing with GST tax splits and credit-due tracking",
      "Offline-first bill queue with idempotent replay — a retry never double-charges",
      "Multi-store inventory with stock counts, transfers and reorder intelligence",
      "Per-staff salesperson attribution driving commission and performance rollups",
      "Bulk SMS / WhatsApp / Email campaigns across six segmentation presets",
      "Loyalty, rewards, coupons and price lists",
      "Purchasing, suppliers, payables and expense tracking",
      "TOTP two-factor authentication on admin accounts, plus a full audit log",
      "Electron desktop client and a React Native mobile app on one FastAPI backend"
    ],
    "tech_stack": [
      "FastAPI",
      "SQLAlchemy 2",
      "Pydantic v2",
      "Alembic",
      "PostgreSQL",
      "React 19",
      "TypeScript",
      "Electron",
      "React Native",
      "Tailwind CSS",
      "JWT",
      "TOTP 2FA",
      "Docker",
      "pytest"
    ],
    "metrics": [
      "35 API modules",
      "29 migrations",
      "93 TSX components",
      "3 clients",
      "Offline-first billing",
      "TOTP 2FA"
    ],
    "github_url": "",
    "demo_url": "",
    "accent_color": "#4F8CFF",
    "is_featured": true
  },
  {
    "slug": "retail-cognitive-os",
    "title": "Retail Cognitive OS",
    "kind": "Retail analytics · Local AI",
    "headline": "Shop analytics that never send your data anywhere.",
    "summary": "Demand forecasts, churn scores and anomaly alerts computed on the shop’s own machine, tested on a real catalogue of 9,189 products.",
    "subtitle": "Offline-first retail intelligence — zero AI APIs",
    "category": "ai_ml",
    "description": "A retail analytics platform that runs its entire intelligence layer locally — no LLM APIs, no cloud inference, no keys. Forecasting, segmentation and anomaly detection are built on scikit-learn, NumPy and SciPy, so a store owner can run it on their own hardware and their data never leaves the building.",
    "long_description": "Retail Cognitive OS is a four-surface product built around one Django REST core: a React + Vite web console, an Electron desktop shell, an Expo mobile client, and the ASGI backend that serves them all.\n\nThe defining constraint is that it ships with zero external AI dependencies. Every prediction — demand forecasting, customer churn scoring, basket association rules, revenue anomaly detection, stock-cover projection — is computed by a local ML engine written against scikit-learn, NumPy, SciPy and plain statistics. There is no OpenAI or Anthropic call anywhere in the intelligence path, which means the platform runs air-gapped and costs nothing per query.\n\nIt is loaded with a real apparel catalogue rather than generated demo data: 9,189 SKUs across 11 categories and 537 brands, imported through a dedicated ingestion engine with its own validation and de-duplication pass. The catalogue analyzer is deliberately honest about its limits — analyses that require transaction history report themselves as unavailable instead of estimating a number the data cannot support.\n\nAuth is SimpleJWT with email as the username field, the backend runs on Daphne/ASGI, and the mobile client shares the same token flow as the web console.",
    "features": [
      "Local ML engine — forecasting, churn, basket rules, anomaly detection, no external API",
      "Catalogue analyzer that reports unavailable analyses instead of guessing",
      "Bulk CSV import engine with validation, de-duplication and dry-run preview",
      "Predictive analytics dashboard with stock-cover and demand projection",
      "Multi-organisation model with per-org scoping on every analytics endpoint",
      "Electron desktop shell and Expo mobile client on a shared JWT session",
      "Conversational assistant answering catalogue questions from local data only",
      "ASGI/Daphne backend for concurrent long-running analysis requests"
    ],
    "tech_stack": [
      "Django",
      "Django REST Framework",
      "React",
      "Vite",
      "Electron",
      "React Native",
      "Expo",
      "scikit-learn",
      "NumPy",
      "SciPy",
      "Daphne / ASGI",
      "SimpleJWT",
      "SQLite",
      "Tailwind CSS"
    ],
    "metrics": [
      "9,189 SKUs",
      "537 brands",
      "11 categories",
      "4 client surfaces",
      "Zero AI API calls",
      "137/137 API tests"
    ],
    "github_url": "",
    "demo_url": "",
    "accent_color": "#00D9FF",
    "is_featured": true
  },
  {
    "slug": "bmb-enterprises",
    "title": "BMB Enterprises",
    "kind": "Client website · Live",
    "headline": "Taking a Ranchi government supplier online.",
    "summary": "A catalogue and services site for a supplier to hospitals, army units and colleges, with one-tap WhatsApp and call enquiries.",
    "subtitle": "Website for a government supplier and contractor in Ranchi",
    "category": "client",
    "description": "BMB Enterprises supplies government offices, hospitals, army units and colleges across Jharkhand. I built their website: a product catalogue by category, their services, the institutions they supply, and one-tap WhatsApp and call buttons for quotes.",
    "long_description": "BMB Enterprises is a Ranchi-based government supplier and contractor registered on GeM. They supply stationery, furniture, housekeeping material, food and fresh produce to institutions such as hospitals, army units, colleges and All India Radio, and take on civil works through GeM and e-Tender.\n\nThe business already had the clients. What it needed was a place online that a government buyer could check in a minute: what they supply, what works they take on, who already trusts them, and how to reach them.\n\nThe site is organised around exactly that. Products are grouped into seven categories, from office stationery to early-morning mess supplies. Services cover civil works, repairs, painting and plumbing, tender execution and furniture installation. A client section shows the institutions they already supply, and WhatsApp and phone buttons sit in the main menu so a buyer can ask for a quote straight away. Customers can also sign up and log in.\n\nIt is live at bmbenterprises.in.",
    "features": [
      "Product catalogue across seven categories, from stationery to fresh produce",
      "Services section for civil works, repairs and GeM / e-Tender execution",
      "Client showcase of the institutions they already supply",
      "WhatsApp and phone enquiry buttons in the main menu",
      "Customer sign up and log in",
      "Works on phones as well as desktops"
    ],
    "tech_stack": [
      "React",
      "Vite",
      "Hostinger"
    ],
    "metrics": [
      "Live site",
      "7 product categories",
      "6 services",
      "Real client"
    ],
    "github_url": "",
    "demo_url": "https://bmbenterprises.in",
    "accent_color": "#C2461A",
    "is_featured": true
  },
  {
    "slug": "desvisa-it-solutions",
    "title": "DesVisa IT Solutions",
    "kind": "My IT services business · Live",
    "headline": "Software for Indian businesses, from the first call to launch day.",
    "summary": "The home of my IT services business: eleven services from websites and POS systems to hosting and AI, a seven-stage way of working, and one place to ask for a quote.",
    "subtitle": "Website for my IT services business",
    "category": "other",
    "description": "DesVisa is the business I offer IT services through: websites, apps, POS and retail software, hosting and AI, for Indian businesses. Its website explains what it does and how a project runs, and takes enquiries.",
    "long_description": "DesVisa is where my work for businesses comes together. It offers eleven services: websites, mobile apps, Electron desktop software, e-commerce, POS and retail systems, hosting, domains and business email, database setup, AI and automation, and maintenance after launch.\n\nThe website is written for business owners, not developers. It lays a project out as seven stages, from requirement gathering and a written quote through design, development, testing and deployment to support, and says what the client gets at the end of each one. Scope, cost and timeline are approved before any building starts.\n\nThe contact page takes three kinds of request: an enquiry, a quote or a call. Visitors pick the service they need and a budget range in rupees, so the first reply can already be specific.\n\nThe site is built with Next.js. An earlier version, with Razorpay checkout and a project-scoping assistant on a Django backend, is on my GitHub as desVisaServiceProvider.",
    "features": [
      "Eleven services, from websites and apps to POS, hosting and AI",
      "Seven-stage process with a deliverable at every stage",
      "Scope, cost and timeline approved before work starts",
      "Enquiry, quote and call requests from one contact page",
      "Service and budget in rupees captured with every enquiry",
      "Pages for services, process, work, pricing and about"
    ],
    "tech_stack": [
      "Next.js",
      "React"
    ],
    "metrics": [
      "Live site",
      "11 services",
      "7-stage process"
    ],
    "github_url": "",
    "demo_url": "https://www.desvisa.com",
    "accent_color": "#C2461A",
    "is_featured": true
  },
  {
    "slug": "lifthire",
    "title": "LiftHire",
    "kind": "Hiring platform",
    "headline": "Jobs, applicants and conversations in one place.",
    "summary": "Job posts, applicant tracking, a professional feed and direct messages for candidates, employers and freelancers.",
    "subtitle": "Hiring and professional network platform",
    "category": "other",
    "description": "A full hiring platform with the social layer attached — job posting and discovery, applicant tracking, a professional feed, direct messaging, connections and notifications, built on Django REST with a React front end.",
    "long_description": "LiftHire treats recruitment as a network problem rather than a job-board problem. The Django backend is split into focused apps — accounts, jobs, feed, network, messaging, notifications and a shared core — each owning its own models and API surface.\n\nOn top of that sits a React + Vite client covering the full product: landing and marketing pages, authentication, a candidate dashboard, job listing and detail views, a post-a-job flow for employers, a professional feed, a connections graph, threaded messaging, a notification centre, profile management, and a freelancer marketplace — alongside the pricing, enterprise, careers, blog and legal pages a real product needs to ship.\n\nThe frontend uses Mock Service Worker for API mocking, which let the UI be built and demoed independently of backend readiness.",
    "features": [
      "Job posting, search and application tracking end to end",
      "Professional feed with posts and engagement",
      "Connection graph and network discovery",
      "Threaded direct messaging between candidates and employers",
      "Notification centre wired across jobs, network and messaging",
      "Separate candidate, employer and freelancer experiences",
      "Full marketing and legal surface — pricing, enterprise, careers, blog, terms"
    ],
    "tech_stack": [
      "Django",
      "Django REST Framework",
      "React",
      "Vite",
      "Framer Motion",
      "Tailwind CSS",
      "Axios",
      "MSW",
      "SQLite"
    ],
    "metrics": [
      "7 Django apps",
      "23 React pages",
      "Messaging + feed",
      "Full ATS flow"
    ],
    "github_url": "",
    "demo_url": "",
    "accent_color": "#7B2FFF",
    "is_featured": true
  },
  {
    "slug": "z-nids",
    "title": "Z-NIDS",
    "kind": "Network security · Machine learning",
    "headline": "Spots the network attack nobody has written a rule for yet.",
    "summary": "It learns what normal traffic looks like, flags what doesn't fit, and gives the security team one place to investigate and respond.",
    "subtitle": "Zero-day network intrusion detection and response",
    "category": "ai_ml",
    "description": "An intrusion detection and response platform for a security team. Known attacks are caught by signatures. Unknown ones are caught by anomaly models trained only on normal traffic. FastAPI and PostgreSQL on the back, a React and TypeScript console on the front.",
    "long_description": "Signature-based tools only catch attacks someone has already written a rule for. Z-NIDS adds a second check: three anomaly models (an Isolation Forest, an autoencoder and a one-class SVM) are trained on normal traffic only, so anything that doesn't look normal gets a score even if nobody has seen it before. Every event ends up as normal, a known attack, or a potential unknown attack, and the autoencoder shows which features made it look unusual.\n\nAround the models sits what an analyst needs day to day: alerts grouped into incidents, MITRE ATT&CK mapping, threat-intel lookups, a live view over WebSockets, reports, and drift monitoring that warns when traffic has moved away from what the models were trained on. Events can come in from Suricata and Zeek logs.\n\nResponse is deliberately careful. Out of the box it only detects. In approval mode a second person with the right role has to sign off before anything runs, internal addresses can never be blocked, and every step is written to an audit log.\n\nThe built-in assistant uses Claude only to write the answer. It gets records pulled from the Z-NIDS database, has to cite each one, and its answer is thrown away if it cites a record that doesn't exist. It can't take actions, and without an API key it falls back to a plain summary of the evidence.",
    "features": [
      "Anomaly models trained on normal traffic only: Isolation Forest, autoencoder and one-class SVM",
      "Shows which features made a flow look unusual",
      "Signature engine, behaviour baselines and correlation rules next to the models",
      "Incidents, investigations and MITRE ATT&CK mapping",
      "Drift monitoring that warns when the models go stale",
      "Response actions behind approval, guardrails and an audit log",
      "Assistant that answers only from stored evidence and cites every record",
      "Suricata and Zeek log ingestion, with a live view over WebSockets"
    ],
    "tech_stack": [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Redis",
      "Celery",
      "scikit-learn",
      "pandas",
      "React",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Prometheus",
      "Claude API"
    ],
    "metrics": [
      "3 anomaly models",
      "21 console screens",
      "MITRE ATT&CK mapped",
      "Audited response actions"
    ],
    "github_url": "https://github.com/Nikhil3121/Z-NIDS",
    "demo_url": "",
    "accent_color": "#C2461A",
    "is_featured": true
  },
  {
    "slug": "desvisa",
    "title": "Desvisa",
    "kind": "Online store · My clothing brand",
    "headline": "A clothing store that handles the order, the payment and the invoice.",
    "summary": "Shoppers sign in with email, Google or their phone, pay through Razorpay, get a PDF invoice and track the order from their account.",
    "subtitle": "Storefront and order backend for my clothing brand",
    "category": "ecommerce",
    "description": "The customer side of my clothing brand's store: catalogue, bag, wishlist, checkout and order history in React, with a Node and Express backend on MongoDB for orders, Razorpay payments, product images and PDF invoices.",
    "long_description": "Desvisa is my own clothing brand, and this is the store its customers use. The front end covers the whole path from browsing to after the sale: product pages, a bag and a wishlist, checkout, order history, order details and order tracking, plus an account area with password changes and a \"log out of all devices\" option.\n\nSign-in runs on Firebase, so people can use email, Google or a phone number. The Express backend checks those sign-ins, keeps products, users and orders in MongoDB, and stores product photos on Cloudinary.\n\nPayments go through Razorpay. The backend creates the Razorpay order and then checks the payment signature with HMAC before marking anything as paid, so a tampered request can't fake a payment. Each order can produce a PDF invoice, and account emails such as verification go out through Nodemailer.",
    "features": [
      "Email, Google and phone sign-in with Firebase",
      "Catalogue, product pages, bag and wishlist",
      "Razorpay checkout with a server-side signature check",
      "PDF invoice for each order",
      "Order history, order details and order tracking",
      "Email verification, password change and log out of all devices",
      "Product images on Cloudinary"
    ],
    "tech_stack": [
      "React",
      "Vite",
      "Redux Toolkit",
      "Tailwind CSS",
      "Firebase Auth",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay",
      "Cloudinary",
      "Nodemailer",
      "PDFKit"
    ],
    "metrics": [
      "Razorpay checkout",
      "PDF invoices",
      "3 ways to sign in",
      "Order tracking"
    ],
    "github_url": "https://github.com/Nikhil3121/Desvisa",
    "demo_url": "",
    "accent_color": "#C2461A",
    "is_featured": true
  },
  {
    "slug": "omniscreen-ai-assistant",
    "title": "OmniScreen AI Assistant",
    "kind": "Desktop AI · Privacy first",
    "headline": "An AI assistant that asks before it looks.",
    "summary": "A floating helper that can see your screen, hear you and read your files, but only what you allow, and can run on a local model.",
    "subtitle": "Privacy-aware multimodal desktop companion",
    "category": "ai_ml",
    "description": "A floating desktop AI companion that sees your screen, hears your voice and reads your files — but only what you explicitly permit. Runs against any OpenAI-compatible endpoint, including fully local models via Ollama or LM Studio.",
    "long_description": "OmniScreen is a frameless, always-on-top PyQt6 widget that sits over whatever you are working in and answers questions about it in text and speech.\n\nThe architecture is a permission-gated event bus. Sensors — screen capture via mss with Tesseract OCR, browser tab detection through window-title parsing, and microphone speech-to-text — all publish through a central bus, and none of them run until the user grants that specific capability. Captured text passes through a regex redaction stage before it is ever sent to a model.\n\nBecause the LLM client targets the OpenAI-compatible interface rather than a specific vendor, pointing it at a local Ollama or vLLM server keeps the whole loop on-device. Conversation memory lives in SQLite with the recent N turns injected into each prompt, and a plugin layer lets new capabilities register without touching the core.",
    "features": [
      "Frameless always-on-top widget — draggable, resizable, position persists",
      "Screen OCR with regex redaction applied before anything leaves the machine",
      "Browser tab awareness across Chrome, Edge, Firefox, Brave and Arc",
      "Speech-to-text input and text-to-speech replies",
      "File attachments — PDF, DOCX, plain text and images via OCR",
      "Vendor-neutral LLM client; point it at Ollama, LM Studio or vLLM to stay offline",
      "SQLite conversation memory with recent-turn context injection",
      "Explicit per-capability permission model and a plugin registry"
    ],
    "tech_stack": [
      "Python",
      "PyQt6",
      "Tesseract OCR",
      "mss",
      "SQLite",
      "pyttsx3",
      "Whisper",
      "pypdf",
      "python-docx",
      "Ollama / LM Studio"
    ],
    "metrics": [
      "Opt-in sensors",
      "Local LLM ready",
      "Voice in + out",
      "On-device memory"
    ],
    "github_url": "",
    "demo_url": "",
    "accent_color": "#FF2D78",
    "is_featured": true
  },
  {
    "slug": "sr-vr-virtual-realm",
    "title": "SR-VR Virtual Realm",
    "kind": "Computer vision · Game",
    "headline": "A shooter where your hand is the controller.",
    "summary": "Point to aim, pinch to fire, fist to reload, all through a normal webcam. Every sound and effect is generated in code.",
    "subtitle": "Gesture-controlled FPS — your hand is the controller",
    "category": "ai_ml",
    "description": "A first-person arcade shooter played entirely with your hand in front of a webcam. Point to aim, pinch to fire, fist to reload. Pure Python — every visual is drawn procedurally and every sound is synthesized at runtime, so it ships with zero asset files.",
    "long_description": "SR-VR turns a webcam into an aiming device. MediaPipe hand landmarks drive the crosshair, and a five-gesture vocabulary — including a two-handed special attack — replaces mouse and keyboard entirely.\n\nThe hard problem in a camera-controlled shooter is that raw landmark data is jittery, and naive smoothing trades precision for lag. SR-VR runs the cursor through a One Euro Filter with an adaptive sensitivity curve, so the aim stays steady when your hand is still and stays responsive when you flick. Webcam capture runs on its own thread to keep frames fresh when the render loop is under load.\n\nThe rest is arcade depth: 4 weapons with distinct recoil curves, 7 enemy types including 3 boss variants, 7 drop-able power-ups, a 10-item between-wave shop, 4 game modes, multi-kill callouts, achievements and a daily challenge seed.\n\nNothing is loaded from disk. Muzzle flash, blood, shell ejection, smoke and damage numbers are drawn procedurally; gunshots are synthesized as layered sub-bass, mid crack and high tail, panned in stereo by enemy position. An AR mode using MediaPipe Selfie Segmentation renders enemies behind the player silhouette.",
    "features": [
      "One Euro Filter aim smoothing with an adaptive sensitivity curve",
      "Five-gesture vocabulary including a two-handed special attack",
      "Threaded webcam capture so tracking stays fresh under render load",
      "Per-weapon recoil patterns, hit-stop frames and headshot slow motion",
      "Procedural particles — muzzle flash, blood, shells, smoke, damage numbers",
      "Runtime-synthesized layered audio with stereo panning by enemy position",
      "AR body-occlusion mode via MediaPipe Selfie Segmentation",
      "Achievements, persistent saves and a daily challenge seed"
    ],
    "tech_stack": [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Pygame",
      "NumPy",
      "pyttsx3"
    ],
    "metrics": [
      "4 weapons",
      "7 enemy types",
      "4 game modes",
      "Zero asset files"
    ],
    "github_url": "https://github.com/Nikhil3121/SR-VR-Virtual-Realm",
    "demo_url": "",
    "accent_color": "#FFB020",
    "is_featured": true
  },
  {
    "slug": "diginex-media",
    "title": "Diginex Media",
    "kind": "Agency website · AI chat",
    "headline": "An agency site whose chatbot never breaks in a demo.",
    "summary": "A marketing site with an AI chat that falls back to scripted answers when no AI key is set, so it always replies.",
    "subtitle": "AI marketing site with a graceful-degradation chatbot",
    "category": "other",
    "description": "A full-stack marketing site for an AI digital-marketing agency, fronted by an \"Ask Diginex\" chatbot that answers from an LLM when a key is configured and falls back to rule-based replies when it is not — so the widget never breaks in a demo.",
    "long_description": "Diginex Media pairs a React + Vite + Tailwind marketing front end with a Django REST backend exposing three endpoints: chat, contact and health.\n\nThe chatbot is the interesting part. Rather than hard-failing without an API key, the backend detects the missing configuration and routes to a rule-based responder instead, so the widget stays functional in local development, in CI, and in front of a client who has not paid for inference yet. Every exchange is logged to a ChatLog model and contact submissions to ContactSubmission, both browsable from Django admin.\n\nThe front end covers the full agency pitch — hero, capability grid, a traditional-vs-AI comparison, problem/solution framing, case studies, testimonials, FAQ and contact — and is responsive across mobile, tablet and desktop.",
    "features": [
      "Ask Diginex AI chat widget with rule-based fallback when no key is present",
      "Chat and contact submissions persisted and reviewable in Django admin",
      "Health endpoint for uptime monitoring",
      "Full agency narrative — capabilities, case studies, testimonials, FAQ",
      "Responsive across mobile, tablet and desktop"
    ],
    "tech_stack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Django",
      "Django REST Framework",
      "OpenAI API",
      "SQLite"
    ],
    "metrics": [
      "3 REST endpoints",
      "Zero-key fallback",
      "Fully responsive",
      "Admin-logged chats"
    ],
    "github_url": "",
    "demo_url": "",
    "accent_color": "#22D3A7",
    "is_featured": false
  },
  {
    "slug": "service-provider",
    "title": "Service Provider",
    "kind": "Services platform · Full stack",
    "headline": "A services business with its customers and enquiries in one place.",
    "summary": "Customers browse services, sign up and get in touch. The owner manages services, users and the enquiry inbox from one admin dashboard.",
    "subtitle": "Service listings, customer accounts and an admin dashboard",
    "category": "other",
    "description": "A full-stack platform for a business that sells services: public service pages and a contact form, customer accounts, and an admin dashboard to run it all. React on the front, Node, Express and MongoDB on the back.",
    "long_description": "Customers can browse and search the services, open a detail page with a photo carousel, and send an enquiry. They can sign up, verify their email and phone, and manage their own profile. On the other side, the owner gets an admin dashboard with live stats, user management, an inbox for enquiries with a status for each one, and a simple editor to add, change, hide or remove services.\n\nMost of the work went into accounts and security. Logins use short-lived access tokens with refresh-token rotation, and the front end quietly refreshes them in the background so nobody gets logged out mid-task. Repeated wrong passwords lock the account, changing your password signs out every session, and the API is protected with reCAPTCHA, rate limits, Helmet headers and input validation.\n\nEmails and SMS codes go through a BullMQ queue on Redis, so a slow email provider never holds up a request. The backend ships with Swagger docs, a Postman collection, Docker and Nginx config and a GitHub Actions pipeline.",
    "features": [
      "Service listing with search, filters, pagination and a detail page",
      "Signup with email verification and phone OTP, plus forgot and reset password",
      "Short-lived logins with refresh-token rotation and silent refresh",
      "Account lock after repeated wrong passwords",
      "Admin dashboard: stats, users, enquiry inbox and service editor",
      "Image uploads to Cloudinary",
      "Email and SMS sent through a Redis-backed queue",
      "Swagger docs, Docker and a GitHub Actions pipeline"
    ],
    "tech_stack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Cloudinary",
      "Docker"
    ],
    "metrics": [
      "Admin dashboard",
      "OTP sign-up",
      "Token rotation",
      "Queued email + SMS"
    ],
    "github_url": "https://github.com/Nikhil3121/ServiceProvider",
    "demo_url": "",
    "accent_color": "#C2461A",
    "is_featured": false
  },
  {
    "slug": "inventory-management",
    "title": "Inventory Manager",
    "kind": "Stock tool · Front end",
    "headline": "Point the laptop camera at a barcode and you're on the right product.",
    "summary": "A stock screen for a small shop: add products, search, update quantities, scan barcodes with the webcam and see what's running low.",
    "subtitle": "Stock screen with webcam barcode scanning",
    "category": "ecommerce",
    "description": "The front end of a stock tool for small shops. It lists products, searches them, updates quantities, and reads barcodes straight from the webcam. React, Vite and Tailwind, talking to a REST API.",
    "long_description": "Small shops often track stock in a notebook or a spreadsheet nobody updates. This is a simple screen for that job: a dashboard showing the total number of products and how many are running low, a product table to search and update quantities, and a form to add new items.\n\nThe scanner uses the laptop's own webcam to read barcodes in the browser, so a shop doesn't need to buy a separate scanner to get started.\n\nThis repo is the front end only. It calls a REST API for products, and the backend repo is still empty, so it isn't something a shop can use yet.",
    "features": [
      "Barcode scanning with the webcam, in the browser",
      "Dashboard with total products and a low-stock count",
      "Product table with search",
      "Add products, update stock and delete items"
    ],
    "tech_stack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "ZXing",
      "Axios",
      "React Router"
    ],
    "metrics": [
      "Webcam barcode scan",
      "Low-stock count",
      "Front end only"
    ],
    "github_url": "https://github.com/Nikhil3121/InventryManagementSystem",
    "demo_url": "",
    "accent_color": "#C2461A",
    "is_featured": false
  },
  {
    "slug": "chat-app",
    "title": "Chat App",
    "kind": "Messaging · Real time",
    "headline": "Messages that arrive the moment they are sent.",
    "summary": "Sign up, pick a contact and start talking. Messages, photos and who's online update live, without a refresh.",
    "subtitle": "Real-time one-to-one chat",
    "category": "other",
    "description": "A real-time chat app: one-to-one messages with text and photos, live online status, and sign-up with a welcome email. React and Zustand on the front, Node, Express, Socket.IO and MongoDB on the back.",
    "long_description": "Every signed-in user holds a Socket.IO connection, so a new message or a friend coming online shows up instantly instead of waiting for a refresh. Messages can carry text or a photo, and photos are stored on Cloudinary.\n\nThe backend checks the login on the socket connection as well as on normal requests, so nobody can listen in on a chat by opening a socket directly. Arcjet sits in front of the API to block bots and rate-limit requests, and new users get a welcome email sent through Resend.",
    "features": [
      "One-to-one messages with text and photos",
      "Live online status for every contact",
      "Login checked on socket connections as well as on requests",
      "Bot blocking and rate limits with Arcjet",
      "Welcome email on sign-up through Resend",
      "Contacts and chats lists, with optional keyboard sounds"
    ],
    "tech_stack": [
      "React",
      "Vite",
      "Zustand",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "Cloudinary",
      "Arcjet",
      "Resend"
    ],
    "metrics": [
      "Socket.IO",
      "Live online status",
      "Photo messages"
    ],
    "github_url": "https://github.com/Nikhil3121/Chatapi",
    "demo_url": "",
    "accent_color": "#C2461A",
    "is_featured": false
  },
  {
    "slug": "portfolio-platform",
    "title": "Developer Portfolio",
    "kind": "This site",
    "headline": "Cooked by Nikhil.",
    "summary": "Static React on Hostinger. No server, no sleep, loads straight away.",
    "subtitle": "This site",
    "category": "devtools",
    "description": "My personal site. It started as a React front end on a Django REST API hosted on Render. It is now a static React build on Hostinger: the contact form posts to Web3Forms and the GitHub numbers come from the public API, so there is no server to keep awake.",
    "long_description": "",
    "features": [],
    "tech_stack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Web3Forms"
    ],
    "metrics": [],
    "github_url": "https://github.com/Nikhil3121/Portfolio-Django",
    "demo_url": "https://cookedbynikhil.com",
    "accent_color": "#00D9FF",
    "is_featured": false
  }
]

export default projects
