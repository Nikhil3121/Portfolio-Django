// Skills are grouped by category. Each skill optionally links to the
// projects (by slug) where it was actually used. The Skills component
// renders these as project-tagged badges instead of dishonest % bars.

export const skillCategories = [
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Python', usedIn: ['portfolio-platform'] },
      { name: 'Django', usedIn: ['portfolio-platform'] },
      { name: 'Django REST Framework', usedIn: ['portfolio-platform'] },
      { name: 'REST API Design', usedIn: ['portfolio-platform'] },
      { name: 'JWT Authentication', usedIn: ['portfolio-platform'] },
      { name: 'Celery (basics)', usedIn: [] },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React', usedIn: ['portfolio-platform'] },
      { name: 'JavaScript (ES6+)', usedIn: ['portfolio-platform'] },
      { name: 'Tailwind CSS', usedIn: ['portfolio-platform'] },
      { name: 'Framer Motion', usedIn: ['portfolio-platform'] },
      { name: 'HTML & CSS', usedIn: ['portfolio-platform'] },
      { name: 'TypeScript (learning)', usedIn: [] },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    skills: [
      { name: 'PostgreSQL', usedIn: ['portfolio-platform'] },
      { name: 'SQLite', usedIn: ['portfolio-platform'] },
      { name: 'MySQL', usedIn: [] },
      { name: 'SQL', usedIn: ['portfolio-platform'] },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & DevOps',
    skills: [
      { name: 'Git & GitHub', usedIn: ['portfolio-platform'] },
      { name: 'VS Code', usedIn: [] },
      { name: 'Postman', usedIn: [] },
      { name: 'Linux CLI', usedIn: [] },
      { name: 'Vercel', usedIn: ['portfolio-platform'] },
      { name: 'Render', usedIn: ['portfolio-platform'] },
    ],
  },
]

// Compact list of technologies for the homepage hero / tech strip.
// Trimmed to what's genuinely in your stack — no Kubernetes, no GraphQL.
export const heroTechTags = [
  { label: 'Python' },
  { label: 'Django' },
  { label: 'DRF' },
  { label: 'React' },
  { label: 'JavaScript' },
  { label: 'Tailwind' },
  { label: 'PostgreSQL' },
  { label: 'Git' },
]

export default skillCategories
