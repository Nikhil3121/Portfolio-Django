// The words on the home page, apart from projects (projects.js), education
// (education.js), the internship (experience.js) and tools (skills.js).
// Edit freely: every section reads from here.
//
// Keep it true. Every claim below points at a real project or a real line on
// the resume; no invented clients, numbers or testimonials.

export const hero = {
  eyebrow: 'Nikhil Kumar · Software developer',
  headline: 'I build the software a business runs on.',
  intro:
    "Billing counters that keep working when the Wi‑Fi drops. Sales data a shop owner can actually read. Websites that bring in enquiries. And AI that helps people without taking their data.",
  now: 'Finishing my MCA at GNIOT and building retail software and client websites.',
  since: '2022',
  latest: {
    slug: 'retailos',
    text: 'RetailOS: a billing counter that keeps selling when the Wi‑Fi drops.',
  },
}

export const solve = {
  title: 'What I solve',
  intro:
    "Every project I take on starts with a business problem, not a tech stack. These are the ones I keep coming back to.",
  problems: [
    {
      problem: "The counter can't stop selling when the Wi‑Fi drops.",
      answer:
        'Billing that keeps working offline and syncs safely later, so no sale is lost and no customer is charged twice.',
      project: 'retailos',
    },
    {
      problem: 'Stock and pricing decisions are made on gut feel.',
      answer:
        'Dashboards that forecast demand, flag slow stock and show what really sells, built from data the business already has.',
      project: 'retail-cognitive-os',
    },
    {
      problem: 'A good business that nobody can find online.',
      answer:
        'Fast, clear websites that explain what you do and make it one tap to ask for a quote.',
      project: 'bmb-enterprises',
    },
    {
      problem: 'Hiring lives in WhatsApp chats and email threads.',
      answer:
        'One place for jobs, applicants and conversations, so good candidates stop slipping through.',
      project: 'lifthire',
    },
  ],
}

export const process = [
  {
    title: 'Understand the business first',
    text: 'I start with how the counter, the store room or the team works today. The tech comes after.',
  },
  {
    title: 'Build the smallest useful version',
    text: 'Something real people can try early, instead of a long plan nobody uses.',
  },
  {
    title: 'Ship it, then watch it',
    text: "Real users show what to fix next. I'd rather learn that in week two than in month six.",
  },
  {
    title: 'Keep it simple to own',
    text: 'Plain hosting, readable code and no surprise bills. This site is static files with no server to pay for.',
  },
]

export const ai = {
  title: 'AI should take work off people, not take their data.',
  intro:
    "Most of my AI work runs on the user's own machine. That keeps it private, keeps it cheap, and keeps it working when the internet doesn't.",
  points: [
    {
      title: "Runs on the shop's own computer",
      text: 'Retail Cognitive OS forecasts demand and flags unusual sales without calling any outside AI service. The data never leaves the building.',
      project: 'retail-cognitive-os',
    },
    {
      title: "Catches what it hasn't seen before",
      text: "Z-NIDS learns what normal network traffic looks like and flags what doesn't fit. Out of the box it only raises alerts, so people decide what happens next.",
      project: 'z-nids',
    },
    {
      title: 'Asks before it looks',
      text: 'OmniScreen reads your screen, voice or files only after you allow each one, and blanks out sensitive text before a model sees it.',
      project: 'omniscreen-ai-assistant',
    },
    {
      title: 'Your hand is the controller',
      text: 'SR-VR turns an ordinary webcam into a game controller with hand tracking. No extra hardware.',
      project: 'sr-vr-virtual-realm',
    },
  ],
  vision:
    "Where I'm heading: helping shops, offices and people move from paper and guesswork to simple digital tools, with AI quietly doing the repetitive parts.",
}

// Short version of education.js + experience.js, in date order.
export const journey = [
  {
    when: '2022',
    title: 'Started my BCA',
    text: 'GNIOT, Greater Noida. First full-stack projects in Django and React.',
  },
  {
    when: 'Apr – Oct 2024',
    title: 'Web Developer, Mentorica Technology',
    text: 'Six months in Gurgaon building Django and React features. Cut page load times by half.',
  },
  {
    when: '2025',
    title: 'BCA done, MCA started',
    text: 'Graduated with a 7.1 GPA and began my MCA at GNIOT (2025 – 2027).',
  },
  {
    when: 'Now',
    title: 'Building for real businesses',
    text: 'Retail software, client websites and local AI tools, alongside my MCA.',
  },
]
