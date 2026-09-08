// Single source of truth for personal identity.
// Every component and the backend AI system prompt reads from here.
// To rebrand the portfolio, edit only this file.

export const profile = {
  fullName: 'Nikhil Kumar',
  shortName: 'Nikhil',
  handle: 'nikhil.dev',
  title: 'Full Stack Developer',
  subtitle: 'MCA Student · Django & React',
  location: 'Noida, India',
  email: 'infonik3121@gmail.com',
  available: true,
  availabilityText: 'Open to internships, full-time and freelance opportunities',

  tagline:
    "I build full-stack web applications with Django, React, and modern Python. Focused on clean architecture, real APIs, and shipping work that actually runs in production.",

  shortBio: [
    "I'm a Master of Computer Applications (MCA) student at GNIOT, Greater Noida, with hands-on experience building production-ready full-stack web apps in Django and React.",
    "I've shipped a real internship at Mentorica Technology, and I write the kind of backend code that scales — REST APIs, JWT auth, PostgreSQL, and clean DRF viewsets. On the frontend I lean into thoughtful UX with React, Tailwind, and Framer Motion.",
    "When I'm not coding, I'm reading about system design, exploring AI tooling, or polishing the next project on my GitHub.",
  ],

  social: {
    github: {
      url: 'https://github.com/Nikhil3121',
      handle: 'Nikhil3121',
      username: 'Nikhil3121',
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/nikhil-kumar-113ab3243',
      handle: 'nikhil-kumar-113ab3243',
    },
    email: {
      url: 'mailto:infonik3121@gmail.com',
      handle: 'infonik3121@gmail.com',
    },
  },

  resumeUrl: '/resume.pdf',

  // Used by AI assistant + meta tags
  seo: {
    title: 'Nikhil Kumar — Full Stack Developer',
    description:
      'Nikhil Kumar is a Full Stack Developer and MCA student based in Noida, India. Building production-grade applications with Django, React, and modern Python.',
    keywords: [
      'Nikhil Kumar',
      'Full Stack Developer',
      'Django Developer',
      'React Developer',
      'Python Developer India',
      'Portfolio',
      'MCA',
    ],
    ogImage: '/og-image.svg',
    siteUrl: 'https://nikhil-portfolio.vercel.app',
  },
}

export default profile
