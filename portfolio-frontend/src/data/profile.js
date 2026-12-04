// Single source of truth for personal identity.
// Every component reads from here.
// To rebrand the portfolio, edit only this file.

export const profile = {
  fullName: 'Nikhil Kumar',
  shortName: 'Nikhil',
  handle: 'cookedbynikhil.com',
  title: 'Software Developer',
  subtitle: 'MCA student at GNIOT',
  location: 'Noida, India',
  email: 'infonik3121@gmail.com',
  available: true,
  availabilityText: 'Full-time roles, internships and freelance projects.',

  tagline: 'I build the software a business runs on.',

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

  // Contact form delivery via Web3Forms (free, no server code).
  // Get a key at https://web3forms.com: enter your email and they mail it to
  // you. Paste it here. It is meant to be public, so it's safe in this file.
  // While empty, the form opens the visitor's email app pre-filled instead.
  contactFormKey: '',

  // Used for the browser tab and meta tags
  seo: {
    title: 'Nikhil Kumar · I build the software a business runs on',
    description:
      'Nikhil Kumar builds billing systems, retail analytics, business websites and privacy-first AI tools. Software developer and MCA student in Noida, India.',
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
    // The live address, no trailing slash, e.g. 'https://nikhilkumar.dev'.
    // Link previews, the Google data block, sitemap.xml and robots.txt are
    // all generated from this at build time (see vite.config.js). Leave it
    // empty until the domain is decided; those tags are skipped meanwhile.
    siteUrl: 'https://cookedbynikhil.com',
  },
}

export default profile
