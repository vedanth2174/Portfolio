export const profile = {
  name: 'Vedant Hippalgave',
  role: 'Final-year student',
  intro: 'I build full-stack apps and the systems that power them.',
  about: 'I’m a final-year computer science and engineering student who focuses on backend development and builds across the stack. During my internship at Edgillence Video Solutions, I built APIs for industrial camera events, developed real-time dashboard components, and deployed containerized services on Azure. Outside work, I’ve built web applications and explored applied machine learning through research on detecting AI-generated images.',
  institution: 'Vishwakarma Institute of Information Technology',
  gpa: '8.69',
  email: 'vedanthstudies@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/vedanth2174' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vedanthippalgave' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Vedant1117/' },
  ] as const,
  resume: 'https://drive.google.com/file/d/1m0epBNkNxit6OGp7XHImDbhbXPXoR8Vz/view?usp=sharing',
};

export const projects = [
  {
    slug: 'queueforge',
    title: 'QueueForge',
    category: 'Backend systems',
    theme: 'queueforge',
    headline: 'Reliable background jobs.',
    workflow: ['Submit a job', 'Persist in PostgreSQL', 'Claim and process', 'Complete or retry'],
    description: 'A PostgreSQL-backed job queue with a REST API, a worker, and a React dashboard.',
    detail: 'Supports idempotent job submission, scheduled execution, retries, and worker lease recovery. The dashboard shows live queue health alongside a simulation lab and recorded benchmarks.',
    skills: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'React', 'GitHub Actions'],
    links: [
      { label: 'Live dashboard', href: 'https://queueforge-gv9b.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/vedanth2174/queueforge' },
    ],
  },
  {
    slug: 'nirvacheforge',
    title: 'NirvacheForge',
    category: 'Startup storefront',
    theme: 'nirvacheforge',
    headline: 'Gaming art for your space.',
    workflow: ['Browse the catalog', 'Design a wall setup', 'Place an order', 'Track the order'],
    description: 'An e-commerce website I built for a startup selling gaming posters, wall setup packs, apparel, and accessories.',
    detail: 'The storefront lets shoppers browse products, build a custom wall setup, order photo prints, and track their orders.',
    skills: [],
    links: [{ label: 'Visit storefront', href: 'https://www.nirvacheforge.in/' }],
  },
  {
    slug: 'reviveiq',
    title: 'ReviveIQ',
    category: 'Razorpay Buildathon',
    theme: 'reviveiq',
    headline: 'Retry payments after recovery.',
    workflow: ['Diagnose the failure', 'Check for recovery', 'Generate a retry link'],
    description: 'A buildathon prototype that identifies systemic payment failures and offers a retry after the issue clears.',
    detail: 'The workflow combines LLM-assisted diagnosis with rule-based recovery checks, generates Razorpay retry links, and logs decisions. It was evaluated with synthetic events and WhatsApp test-mode delivery.',
    skills: ['JavaScript', 'Node.js', 'LLM integration', 'Razorpay API'],
    links: [{ label: 'Source code', href: 'https://github.com/vedanth2174/ReviveIQ' }],
  },
];

export const certificates = [
  {
    title: 'IBM Full Stack Software Developer',
    issuer: 'IBM · Coursera',
    date: '2026-04-15',
    dateLabel: 'April 15, 2026',
    href: 'https://www.coursera.org/account/accomplishments/professional-cert/BQX3OGVQMU7U',
  },
  {
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'EdCreate Foundation · Cisco Networking Academy',
    date: '2025-07-18',
    dateLabel: 'July 18, 2025',
    href: 'https://drive.google.com/file/d/1ZK4ij6CAjlIEJYLE_iN0v85RKqHPQTbR/view?usp=sharing',
  },
  {
    title: 'CCNAv7: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    date: '2025-02-26',
    dateLabel: 'February 26, 2025',
    href: 'https://drive.google.com/file/d/1tNjv1VongqKvxmFlOMWh18toZSdNqHYu/view?usp=sharing',
  },
  {
    title: 'Leadership +',
    issuer: 'Udemy',
    date: '2025-04-21',
    dateLabel: 'April 21, 2025',
    href: 'https://drive.google.com/file/d/1aR8vUrf4es71PQj-toRStgeId0QNvO7I/view?usp=sharing',
  },
  {
    title: 'C++ for Beginners',
    issuer: 'Infosys Springboard',
    date: '2023-11-21',
    dateLabel: 'November 21, 2023',
    href: 'https://drive.google.com/file/d/1n7kVbNZXD_xy0EhhcEOWlystmWfjoHcj/view?usp=sharing',
  },
];

export const skillGroups = [
  { label: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
  { label: 'Web & data', skills: ['React', 'Next.js', 'Node.js', 'Express', 'Flask', 'REST APIs', 'PostgreSQL', 'MongoDB'] },
  { label: 'Testing & infrastructure', skills: ['Vitest', 'Supertest', 'GitHub Actions', 'Docker', 'Microsoft Azure', 'Linux'] },
  { label: 'Systems & machine learning', skills: ['Background jobs', 'TensorFlow', 'CNNs', 'LLM integration'] },
];
