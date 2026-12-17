// Everything the site says lives here. The components only lay it out.

// Search and sharing. Used by the pages at runtime (src/lib/seo.js) and by
// the build step that writes each route's HTML head (scripts/seo.mjs).
export const site = {
  url: 'https://aungkaungsett.web.app',
  name: 'Aung Kaung Sett',
  title: 'Aung Kaung Sett — Full Stack Developer in Yangon',
  description:
    'Aung Kaung Sett is a full stack developer in Yangon, Myanmar, building web and mobile apps end to end with React, Node.js and PostgreSQL — the interface, the API and the data underneath.',
  image: '/work/og-image.png',
  imageAlt: 'Aung Kaung Sett — Full Stack Developer',
  locale: 'en_US',
}

export const profile = {
  name: 'Aung Kaung Sett',
  first: 'Aung Kaung',
  last: 'Sett',
  role: 'Full stack developer',
  location: 'Yangon, Myanmar',
  timeZone: 'Asia/Yangon',
  portrait: '/work/portrait.webp',
  resume: '/Aung_Kaung_SettCV.pdf',

  lede: 'I build web and mobile apps end to end — from the screen people touch down to the server and the data underneath.',

  // Rotates in the hero: "I build <word>".
  builds: ['the interface', 'the API', 'the data layer', 'the whole thing'],

  // Words light up one by one as this scrolls past.
  statement:
    'I like owning a feature from the first pixel to the last query — so the screen, the API and the database all agree with each other.',

  about: [
    'I work in JavaScript across the whole stack — React and TanStack on the front, Node and Express behind it, with MongoDB or Postgres and Sequelize underneath. Lately that has extended into mobile as well.',
    'I started with Java and Spring in 2022 through ITPEC before moving into the JS ecosystem. That backend background still shapes how I design APIs today.',
  ],

  facts: [
    { label: 'Based in', value: 'Yangon, Myanmar' },
    { label: 'Right now', value: 'Full Stack Engineer, Property Seeker Myanmar' },
    { label: 'Writing code since', value: '2022 — Java & Spring' },
  ],
}

// The three layers of the 3D stack, top to bottom. Each one gets its own
// moment in the pinned scroll section.
export const layers = [
  {
    id: 'interface',
    name: 'Interface',
    title: 'The screens people touch.',
    body: 'Web and mobile front ends in React and TanStack, styled with Tailwind — including the Property Seeker Myanmar apps on iOS and Android.',
    tools: ['React', 'TanStack', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    id: 'api',
    name: 'API',
    title: 'The contract in between.',
    body: 'REST APIs in Node and Express, with a Java and Spring background — plus media services, routing live video through MediaMTX.',
    tools: ['Node.js', 'Express', 'Java', 'Spring', 'MediaMTX'],
  },
  {
    id: 'data',
    name: 'Data',
    title: 'What everything stands on.',
    body: 'Schemas and queries in PostgreSQL and MongoDB through Sequelize, Firebase where it fits, and FFmpeg pipelines for recorded video.',
    tools: ['PostgreSQL', 'MongoDB', 'Sequelize', 'Firebase', 'FFmpeg'],
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Kaungsett45' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aung-kaung-sett-4244b721a/' },
  { label: 'Instagram', href: 'https://www.instagram.com/rezzwxx' },
  { label: 'X', href: 'https://x.com/kau72149604' },
]

export const contact = {
  email: 'aungkaungsett999@gmail.com',
  phone: '+95 9761720998',
}

// Newest first. `to: null` renders as "Now".
export const experience = [
  {
    org: 'Property Seeker Myanmar',
    logo: '/psm.jpeg',
    role: 'Full Stack Engineer',
    category: 'On-site',
    from: 'Jun 2026',
    to: null,
    points: [
      'Build and maintain both the mobile and the web application.',
      'Ship feature updates and ongoing maintenance across both platforms.',
      'Handle deployment to the server and keep the running services healthy.',
    ],
  },
  {
    org: 'Galaxy Wave',
    logo: '/gw.jpg',
    role: 'Software Engineer Intern',
    category: 'Internship',
    from: 'May 2026',
    to: 'Aug 2026',
    points: [
      'Built projects across the stack alongside the engineering team.',
      'Worked in video streaming: FFmpeg for transcoding and processing, MediaMTX for stream routing and delivery.',
      'Built up domain knowledge in streaming media pipelines and real-time delivery.',
    ],
  },
  {
    org: 'Code Mal',
    logo: '/codemal.svg',
    role: 'Content Writer',
    category: 'Volunteer',
    from: 'Jan 2024',
    to: 'Jun 2025',
    points: [
      'Wrote technical guides and documentation for a developer audience.',
      'Contributed copy and UI design for nonprofit client websites.',
    ],
  },
  {
    org: 'Freelance',
    logo: null,
    role: 'Web Developer',
    category: 'Self-employed',
    from: 'Jan 2023',
    to: null,
    points: [
      'Built websites and web apps for individual clients and small businesses.',
      'Took each project from design and front end through to the backend and deployment.',
    ],
  },
]

// Not rendered right now. Kept so it can come back without retyping.
export const education = [
  { org: 'Udemy', detail: 'Figma UI/UX: Zero to Hero', year: '2024' },
  { org: 'MCPA', detail: 'Fundamental IT Engineer Examination (FE)', year: '2022' },
  { org: 'MCPA', detail: 'IT Passport Examination (IP)', year: '2022' },
  { org: 'Princeton', detail: 'English Language Proficiency, summer program', year: '2019' },
  { org: 'YMW Solutions', detail: 'Digital Information Literacy', year: '2019' },
]

// Shown in the horizontal gallery, in this order.
export const projects = [
  {
    id: 'psm',
    title: 'Property Seeker Myanmar',
    category: 'On-site',
    year: '2026',
    summary:
      'A real estate app for finding homes, apartments and land to rent or buy in Myanmar. I ship features across the mobile apps and the backend, and keep the servers running.',
    // TODO: add the mobile framework and backend stack.
    stack: ['iOS', 'Android', 'Web', 'API'],
    screens: [
      { src: '/work/psm-01-home.webp', alt: 'Home screen with featured listings and categories' },
      { src: '/work/psm-04-map.webp', alt: 'Map search' },
      { src: '/work/psm-03-detail.webp', alt: 'Property detail page' },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/mm/app/property-seeker-myanmar/id6815570508' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.propertyseekermm.app' },
    ],
  },
  {
    id: 'univision',
    title: 'Univision',
    category: 'Internship',
    year: '2026',
    summary:
      'An enterprise surveillance platform — live feeds, recording playback with clip export, roles and audit logs. I built the recording playback: timeline, player and MP4 segment export.',
    stack: ['React', 'TanStack Router', 'Node', 'Express', 'MediaMTX'],
    image: { src: '/work/univision.webp', alt: 'Univision recordings screen with timeline, player and segment export' },
    links: [],
  },
  {
    id: 'quote',
    title: 'Quote Generator',
    category: 'Personal',
    year: '2023',
    summary: 'A quote generator with shareable cards, built on React and Firebase.',
    stack: ['React', 'Tailwind', 'Firebase'],
    video: '/video/Quote.mp4',
    poster: '/work/quote-poster.webp',
    links: [
      { label: 'Code', href: 'https://github.com/Kaungsett45/quotegenerator' },
      { label: 'Demo', href: 'https://drive.google.com/file/d/1XK7gtD-9WAjZroafdMeEF7cW7B5udbIh/view?usp=sharing' },
    ],
  },
  {
    id: 'rublet',
    title: 'Rublet',
    category: 'Personal',
    year: '2022',
    summary: 'A movie streaming platform with full-text search and filtering across the catalogue.',
    stack: ['Java', 'Spring', 'CSS'],
    video: '/video/Rublet.mp4',
    poster: '/work/rublet-poster.webp',
    links: [
      { label: 'Code', href: 'https://github.com/Kaungsett45/Rublet' },
      { label: 'Demo', href: 'https://drive.google.com/file/d/1kMMMkJqDOxg3yYGkUObZooxXWka_r863/view?usp=sharing' },
    ],
  },
  {
    id: 'quizzi',
    title: 'Quizzi',
    category: 'Personal',
    year: '2022',
    summary: 'An interactive quiz system with question banks and real-time scoring.',
    stack: ['Java', 'Spring', 'CSS'],
    video: '/video/Quizzi.mp4',
    poster: '/work/quizzi-poster.webp',
    links: [
      { label: 'Code', href: 'https://github.com/Kaungsett45/QuzziSystem' },
      { label: 'Demo', href: 'https://drive.google.com/file/d/1dS7NgOjawJAhvOGwJJ8wSl1UwvjRwLtT/view?usp=sharing' },
    ],
  },
]

// The notes are written in Burmese; the English title is a gloss.
// `published` is the ISO date for search engines; `date` is what shows.
export const posts = [
  {
    slug: 'blog-1',
    title: 'How React’s virtual DOM keeps updates cheap',
    titleMy: 'React ရဲ့ Virtual DOM ဘယ်လို အလုပ်လုပ်သလဲ',
    description: 'A short explainer in Burmese on React’s virtual DOM: how diffing finds what changed so only that part of the page updates.',
    date: '6 Aug 2024',
    published: '2024-08-06',
    image: '/reactvirtual.svg',
  },
  {
    slug: 'blog-2',
    title: 'useState, one counter at a time',
    titleMy: 'useState ကို counter လေးနဲ့ နားလည်ကြမယ်',
    description: 'Learn React’s useState hook in Burmese by building a simple counter, one step at a time.',
    date: '11 Aug 2024',
    published: '2024-08-11',
    image: '/Reusest.svg',
  },
  {
    slug: 'blog-3',
    title: 'Tools that make React work easier',
    titleMy: 'React developer တွေအတွက် အသုံးဝင်တဲ့ tool များ',
    description: 'A Burmese guide to tools that make day-to-day React development faster and easier.',
    date: '20 Aug 2024',
    published: '2024-08-20',
    image: '/bg3.svg',
  },
]

// The notes index page.
export const notesPage = {
  title: 'Notes on React (in Burmese) — Aung Kaung Sett',
  description: 'Short React explainers for developers starting out, written in Burmese by Aung Kaung Sett: the virtual DOM, useState and handy tools.',
}

export const nav = [
  { href: '/#stack', label: 'Stack' },
  { href: '/#work', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/blogs', label: 'Notes' },
]
