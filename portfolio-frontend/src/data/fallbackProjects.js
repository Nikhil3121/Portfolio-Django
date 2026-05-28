// Optional client-side fallback so the Projects section never sits empty
// when the Django backend is down or unseeded. Add or remove freely.
//
// To replace with real data: add projects via the Django admin at
// /admin/projects/project/ — the frontend prefers API data and only
// falls back to this list when the API call fails or returns empty.

export const fallbackProjects = [
  {
    id: 'portfolio-platform',
    slug: 'portfolio-platform',
    title: 'Developer Portfolio Platform',
    subtitle: 'This site — React + Django + DRF',
    description:
      'A full-stack personal portfolio with a real Django REST backend, JWT-protected admin, and a React + Vite frontend with Framer Motion animations.',
    category: 'devtools',
    tech_stack: ['React', 'Django', 'DRF', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    github_url: 'https://github.com/Nikhil3121',
    demo_url: '',
    accent_color: '#00D9FF',
    is_featured: true,
  },
]

export default fallbackProjects
