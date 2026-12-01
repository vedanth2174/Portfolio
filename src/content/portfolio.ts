export const profile = {
  name: 'Vedant Hippalgave',
  role: 'Final-year student',
  intro: 'I build full-stack web applications, from storefronts to the backend systems that support them.',
  about: 'I’m a final-year student at Vishwakarma Institute of Information Technology. My projects span e-commerce, reliable background job processing, and payment recovery workflows.',
  institution: 'Vishwakarma Institute of Information Technology',
  gpa: '8.69',
  email: 'vedanthstudies@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/vedanth2174' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vedanthippalgave' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Vedant1117/' },
  ],
  resume: 'https://drive.google.com/file/d/1m0epBNkNxit6OGp7XHImDbhbXPXoR8Vz/view?usp=sharing',
};

export const projects = [
  {
    slug: 'queueforge',
    title: 'QueueForge',
    category: 'Backend systems',
    theme: 'queueforge',
    headline: 'Reliable background jobs.',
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
    description: 'A buildathon prototype that identifies systemic payment failures and offers a retry after the issue clears.',
    detail: 'The workflow combines LLM-assisted diagnosis with rule-based recovery checks, generates Razorpay retry links, and logs decisions. It was evaluated with synthetic events and WhatsApp test-mode delivery.',
    skills: ['JavaScript', 'Node.js', 'LLM integration', 'Razorpay API'],
    links: [{ label: 'Source code', href: 'https://github.com/vedanth2174/ReviveIQ' }],
  },
];

export const skills = [
  'TypeScript', 'JavaScript', 'React', 'Node.js', 'Express', 'PostgreSQL',
  'REST APIs', 'Background jobs', 'Automated testing', 'GitHub Actions', 'LLM integration',
];
