export const featuredProject = {
  id: 'ieee-benefits',
  name: 'IEEE Opportunity Tracker / Benefits Platform',
  status: 'Deployed & Ongoing',
  summary:
    'A full-stack aggregation platform that helps IEEE student members discover competitions, paper contests, hackathons, and grants across 39 IEEE Societies and 8 Technical Councils.',
  motivation:
    'Opportunities published across dozens of IEEE society and council sites are scattered and easy for students to miss. I built an automated tracker to collect, deduplicate, and structure them into a single searchable feed.',
  contribution:
    'Architected the hybrid scraping pipeline (Vercel serverless API enqueuing jobs to a Railway worker with Axios-first fetching and Playwright fallback), added canonical URL deduplication and Gemini API extraction into Neon PostgreSQL via Prisma, and built the React + Vite frontend with persona-aware filtering and an admin verification dashboard. Later selected to contribute to the official IEEE Benefits platform engineering team.',
  architecture: [
    'React / Vite',
    'Express / Vercel API',
    'Neon PostgreSQL + Prisma',
    'Railway Worker',
    'Axios → Playwright Fallback',
    'Gemini API Extraction',
  ],
  tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL (Neon)', 'Prisma', 'Playwright', 'Google Gemini API', 'Vercel', 'Railway'],
  links: [
    { label: 'GitHub Repository', url: 'https://github.com/psreyas09/ieee' },
    { label: 'Live Tracker', url: 'https://ieee-eosin.vercel.app/' },
    { label: 'Official Platform', url: 'https://benefits.students.ieee.org/' },
  ],
};

export const projects = [
  {
    id: 'neethi',
    number: '01',
    name: 'Neethi',
    status: 'Experimental Prototype',
    brief: 'An experimental legal assistance web app focused on making Indian legal information and case retrieval more approachable.',
    disclaimer: 'Experimental prototype only — not legal advice and not a substitute for a qualified legal professional.',
    motivation:
      'Indian statutes and court judgments are publicly available but often hard for non-lawyers to navigate and read quickly.',
    contribution:
      'Built an interactive interface exploring Indian Kanoon-style legal retrieval, category browsing (criminal, civil, constitutional, corporate), and AI-assisted explanation of legal terms.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Legal Information Retrieval', 'LLM Exploration'],
    links: [
      { label: 'Live Demo', url: 'https://neethi.vercel.app/' },
      { label: 'Earlier Repo (lawyer-app)', url: 'https://github.com/psreyas09/lawyer-app' },
    ],
  },
  {
    id: 'classdesk',
    number: '02',
    name: 'ClassDesk',
    status: 'Deployed',
    brief: 'A compact web app for college classrooms to track active assignments, records, forms, and anonymous student queries.',
    motivation:
      'Important assignment deadlines and class updates frequently get buried in messaging groups. ClassDesk keeps only active work visible with a 4-day post-deadline auto-expiry rule.',
    contribution:
      'Built the full React/TypeScript interface and Supabase integration with role-based CR admin tools, Asia/Kolkata deadline handling, privacy-masked anonymous complaints via RLS views, and a public resolved log.',
    tech: ['TypeScript', 'React', 'Supabase', 'Vercel'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/psreyas09/class' },
      { label: 'Live App', url: 'https://class-chi-topaz.vercel.app/' },
    ],
  },
  {
    id: 'acadsync',
    number: '03',
    name: 'AcadSync',
    status: 'Academic Project',
    brief: 'A Java Swing desktop application that generates clash-free academic timetables with faculty, room, and subject constraints.',
    motivation:
      'Building semester timetables manually across classes, rooms, and faculty schedules is error-prone and tedious.',
    contribution:
      'Designed the object-oriented data model, conflict-checking scheduling logic, role-based views (Admin / Faculty), and day-wise, room-wise, and faculty-wise Swing screens.',
    tech: ['Java', 'Java Swing', 'SQLite', 'OOP'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/psreyas09/acadsync' },
    ],
  },
  {
    id: 'myosa-v2',
    number: '04',
    name: 'MYOSA v2 — Vibration & Sway Monitor',
    status: 'Hardware Prototype',
    brief: 'ESP32 firmware sampling an MPU6050 IMU at 100 Hz with FreeRTOS, dual-rate Radix-2 FFT analysis, OLED telemetry pages, and relay/buzzer alerts.',
    motivation:
      'Exploring real-time embedded signal processing and safe I2C concurrency on microcontroller hardware.',
    contribution:
      'Structured the modular C++ firmware into dedicated IMU, FFT analyzer, OLED dashboard renderer, and mutex-guarded system state modules.',
    tech: ['C++', 'ESP32', 'FreeRTOS', 'MPU6050', 'Radix-2 FFT', 'I2C / OLED'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/psreyas09/myosa_v2' },
    ],
  },
];

export const experiments = [
  {
    id: 'staring-contest',
    name: 'Staring Contest',
    type: 'Web / CV Experiment',
    desc: 'A playful React + MediaPipe webcam game built with Muhammad Shazwan — blink and you get Rickrolled until you flash an open palm.',
    tech: 'React · JavaScript · MediaPipe',
    links: [
      { label: 'Live', url: 'https://staring-contest.vercel.app/' },
      { label: 'Repo', url: 'https://github.com/psreyas09/staring-contest' },
    ],
  },
  {
    id: 'lyricsflow',
    name: 'LyricFlow',
    type: 'Linux Desktop Utility',
    desc: 'A Python MPRIS-based synced lyrics viewer for Linux desktops with .rpm, .deb, and Arch package builds.',
    tech: 'Python · MPRIS · Linux',
    links: [{ label: 'Repo', url: 'https://github.com/psreyas09/lyricsflow' }],
  },
  {
    id: 'trinity',
    name: 'Trinity',
    type: 'Early LLM Experiment',
    desc: 'A small Python chatbot experiment powered by the Gemini API with conversation logging.',
    tech: 'Python · Gemini API',
    links: [{ label: 'Repo', url: 'https://github.com/psreyas09/Trinity' }],
  },
  {
    id: 'rising-stars-flyer',
    name: 'Rising Stars Flyer Generator',
    type: 'Client-side Tool',
    desc: 'Browser-based React tool for generating 3000×3000px attendee flyers for the Rising Stars event.',
    tech: 'React · Canvas · Vite',
    links: [{ label: 'Repo', url: 'https://github.com/psreyas09/rising-stars' }],
  },
];
