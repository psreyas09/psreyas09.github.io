export const featuredProject = {
  id: 'ieee-benefits',
  number: '01',
  name: 'IEEE Opportunity Tracker',
  status: 'Live · Official Team',
  outcome: 'Tracks opportunities across 39 IEEE Societies and 8 Technical Councils; led to selection for the official benefits.students.ieee.org engineering team.',
  summary:
    'Full-stack aggregator that discovers, deduplicates, and organizes student competitions, paper contests, hackathons, and grants from across IEEE.',
  contribution:
    'Built the automated crawling pipeline (serverless enqueue to a Railway worker with Axios-first fetching and Playwright fallback), Gemini API extraction into Neon PostgreSQL via Prisma, and the React feed with persona-based filtering and admin verification.',
  tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Playwright', 'Gemini API'],
  links: [
    { label: 'GitHub', url: 'https://github.com/psreyas09/ieee' },
    { label: 'Live Tracker', url: 'https://ieee-eosin.vercel.app/' },
    { label: 'Official Platform', url: 'https://benefits.students.ieee.org/' },
  ],
};

export const projects = [
  {
    id: 'classdesk',
    number: '02',
    name: 'ClassDesk',
    status: 'Deployed',
    summary: 'Classroom web app for tracking active assignments, records, forms, and anonymous student queries with 4-day post-deadline auto-expiry.',
    contribution: 'Built the TypeScript + React frontend, Supabase schema with RLS-masked anonymous complaints, CR admin dashboard, and public resolved log.',
    tech: ['TypeScript', 'React', 'Supabase', 'Vercel'],
    links: [
      { label: 'GitHub', url: 'https://github.com/psreyas09/class' },
      { label: 'Live', url: 'https://class-chi-topaz.vercel.app/' },
    ],
  },
  {
    id: 'myosa-v2',
    number: '03',
    name: 'MYOSA v2',
    status: 'Hardware',
    summary: 'ESP32 vibration and sway monitor sampling an MPU6050 IMU at 100 Hz with FreeRTOS, dual-rate Radix-2 FFT analysis, OLED telemetry, and relay/buzzer alerts.',
    contribution: 'Designed the modular C++ firmware with mutex-guarded state, IMU sampling loop, FFT engine, and three-page OLED dashboard.',
    tech: ['C++', 'ESP32', 'FreeRTOS', 'MPU6050', 'FFT'],
    links: [{ label: 'GitHub', url: 'https://github.com/psreyas09/myosa_v2' }],
  },
  {
    id: 'acadsync',
    number: '04',
    name: 'AcadSync',
    status: 'Desktop',
    summary: 'Java Swing application that generates clash-free academic timetables respecting faculty availability, room capacity, and weekly subject loads.',
    contribution: 'Implemented the OOP scheduling model, conflict detection logic, role-based views (Admin/Faculty), and day-, room-, and faculty-wise Swing interfaces.',
    tech: ['Java', 'Swing', 'SQLite', 'OOP'],
    links: [{ label: 'GitHub', url: 'https://github.com/psreyas09/acadsync' }],
  },
  {
    id: 'neethi',
    number: '05',
    name: 'Neethi',
    status: 'Prototype',
    summary: 'Experimental legal retrieval interface exploring Indian case search and plain-language explanations of statutes. Not legal advice.',
    contribution: 'Built the web interface, category browsing (criminal, civil, constitutional, corporate), and AI-assisted query exploration flow.',
    tech: ['JavaScript', 'HTML/CSS', 'Legal Retrieval', 'LLM'],
    links: [
      { label: 'Live', url: 'https://neethi.vercel.app/' },
      { label: 'Repo', url: 'https://github.com/psreyas09/lawyer-app' },
    ],
  },
];
