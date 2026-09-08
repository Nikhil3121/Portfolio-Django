// Skills are grouped by category. Each skill optionally links to the
// projects (by slug) where it was actually used. The Skills component
// renders these as project-tagged badges instead of dishonest % bars.
//
// Slugs must match seed_projects.py. A skill with an empty usedIn renders as
// a plain badge — use that for real skills with no shipped project yet, and
// delete the skill outright rather than inventing a project for it.

export const skillCategories = [
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      {
        name: 'Python',
        usedIn: ['retailos', 'retail-cognitive-os', 'omniscreen-ai-assistant', 'sr-vr-virtual-realm', 'portfolio-platform'],
      },
      { name: 'Django', usedIn: ['portfolio-platform', 'retail-cognitive-os', 'lifthire', 'diginex-media'] },
      { name: 'Django REST Framework', usedIn: ['portfolio-platform', 'retail-cognitive-os', 'lifthire', 'diginex-media'] },
      { name: 'FastAPI', usedIn: ['retailos'] },
      { name: 'SQLAlchemy 2', usedIn: ['retailos'] },
      { name: 'Pydantic v2', usedIn: ['retailos'] },
      { name: 'Alembic', usedIn: ['retailos'] },
      { name: 'REST API Design', usedIn: ['retailos', 'portfolio-platform', 'retail-cognitive-os', 'lifthire'] },
      { name: 'JWT Authentication', usedIn: ['retailos', 'retail-cognitive-os', 'portfolio-platform', 'lifthire'] },
      { name: 'TOTP 2FA', usedIn: ['retailos'] },
      { name: 'Async I/O', usedIn: ['retailos', 'retail-cognitive-os'] },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React', usedIn: ['retailos', 'portfolio-platform', 'retail-cognitive-os', 'lifthire', 'diginex-media'] },
      { name: 'TypeScript', usedIn: ['retailos'] },
      { name: 'JavaScript (ES6+)', usedIn: ['portfolio-platform', 'lifthire', 'diginex-media'] },
      { name: 'Electron', usedIn: ['retailos', 'retail-cognitive-os'] },
      { name: 'Tailwind CSS', usedIn: ['retailos', 'portfolio-platform', 'lifthire', 'diginex-media'] },
      { name: 'Framer Motion', usedIn: ['portfolio-platform', 'lifthire'] },
      { name: 'HTML5 & CSS3', usedIn: ['portfolio-platform', 'diginex-media'] },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    skills: [
      { name: 'PostgreSQL', usedIn: ['retailos', 'portfolio-platform'] },
      { name: 'SQLite', usedIn: ['retail-cognitive-os', 'omniscreen-ai-assistant', 'lifthire', 'diginex-media'] },
      { name: 'MySQL', usedIn: [] },
      { name: 'SQL', usedIn: ['retailos', 'portfolio-platform', 'retail-cognitive-os'] },
      { name: 'Database Design', usedIn: ['retailos', 'retail-cognitive-os', 'lifthire'] },
    ],
  },
  {
    id: 'ml',
    label: 'Data & ML',
    skills: [
      { name: 'scikit-learn', usedIn: ['retail-cognitive-os'] },
      { name: 'NumPy', usedIn: ['retail-cognitive-os', 'sr-vr-virtual-realm'] },
      { name: 'SciPy', usedIn: ['retail-cognitive-os'] },
      { name: 'OpenCV', usedIn: ['sr-vr-virtual-realm'] },
      { name: 'MediaPipe', usedIn: ['sr-vr-virtual-realm'] },
    ],
  },
  {
    id: 'core',
    label: 'Core Competencies',
    skills: [
      { name: 'Data Structures & Algorithms', usedIn: [] },
      { name: 'Performance Optimization', usedIn: ['retail-cognitive-os', 'sr-vr-virtual-realm'] },
      { name: 'Clean Code Principles', usedIn: [] },
      { name: 'Problem Solving', usedIn: [] },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & DevOps',
    skills: [
      { name: 'Git & GitHub', usedIn: ['retailos', 'portfolio-platform', 'sr-vr-virtual-realm'] },
      { name: 'Docker', usedIn: ['retailos'] },
      { name: 'Render', usedIn: ['portfolio-platform'] },
      { name: 'Postman', usedIn: [] },
      { name: 'VS Code', usedIn: [] },
      { name: 'Linux CLI', usedIn: [] },
      { name: 'Agile Collaboration', usedIn: [] },
    ],
  },
]

// Compact list of technologies for the homepage hero / tech strip.
// Trimmed to what's genuinely in your stack — no Kubernetes, no GraphQL.
export const heroTechTags = [
  { label: 'Python' },
  { label: 'Django' },
  { label: 'DRF' },
  { label: 'FastAPI' },
  { label: 'React' },
  { label: 'TypeScript' },
  { label: 'Tailwind' },
  { label: 'PostgreSQL' },
  { label: 'Git' },
]

export default skillCategories
