/**
 * Site-wide content & settings. Edit copy here — every page reads from this file.
 * Projects live in src/content/work/<slug>/index.md (see README).
 */

export const SITE = {
  name: 'Slyke',
  legalName: 'Slyke Studio',
  url: 'https://slyke.dev', // ← change to your real domain
  title: 'Slyke — Design & engineering partner for scale-ups and enterprise products',
  description:
    'Slyke is a senior design and engineering partner for scale-ups and enterprise teams. Product UI/UX, landing pages, websites, branding and full-stack builds — from Figma to production.',
  tagline: 'Design & engineering partner for scale-ups and enterprise products.',
  locale: 'en',
  email: 'hello@slyke.dev', // ← change
  bookingUrl: '/contact',
  availability: 'Booking 2 new projects for Q1 2027',
  location: 'Remote · working worldwide',
  replyTime: 'Replies within 1 business day',
  socials: {
    x: 'https://x.com/xau_slyke', // ← add your handles (also feeds JSON-LD sameAs)
    linkedin: 'https://www.linkedin.com/in/adewale-sylvester-537458282/',
    dribbble: 'https://dribbble.com/sylvesterAdewale',
    github: 'https://github.com/sylvesterAdewale',
  },
  /** Optional: set to a form endpoint (Formspree, Basin, etc). Empty = mailto fallback. */
  formEndpoint: '',
};

export const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/#faq' },
];

export const HERO = {
  eyebrow: 'Design × Engineering studio',
  title: ['Design & engineering', 'for products that scale'],
  lead: 'Slyke works as an extension of your in-house team — shipping high-fidelity product design, interactive websites and production-grade code for scale-ups and enterprise products.',
  chips: [
    'Product UI/UX',
    'Design systems',
    'Landing pages',
    'Marketing sites',
    'Web apps',
    'Mobile apps',
    'Brand identity',
    'Figma → Next.js',
    'Dashboards',
    'Motion & interaction',
  ],
};

export const STATS = [
  { value: 100, suffix: '%', label: 'Senior talent on every project' },
  { value: 7, suffix: ' days', label: 'From first call to first deliverable' },
  { value: 1, suffix: ' team', label: 'Design and code under one roof' },
];

export const STACK = [
  'Figma',
  'Framer',
  'Webflow',
  'Astro',
  'Next.js',
  'React Native',
  'TypeScript',
  'Supabase',
  'PostgreSQL',
  'Rive',
  'Jitter',
  'After Effects',
];

export const TICKER = [
  'research',
  'flows',
  'wireframes',
  'design systems',
  'prototypes',
  'motion',
  'front-end',
  'back-end',
  'QA',
  'launch',
  'iterate',
  'scale',
];

export const DIFFERENCE = [
  {
    id: 'D/01',
    title: 'Senior people, start to finish',
    body: 'No hand-offs to juniors. The people you meet on the first call are the people pushing pixels and shipping code.',
    vs: ['Junior hand-offs', 'Senior only'],
    art: 'senior',
  },
  {
    id: 'D/02',
    title: 'Design and code, one team',
    body: 'One multidisciplinary crew owns UX, UI, motion and engineering — so nothing gets lost between vendors.',
    vs: ['Split vendors', 'One team'],
    art: 'oneteam',
  },
  {
    id: 'D/03',
    title: 'Days to start, not months',
    body: 'Skip the hiring cycle. We kick off within days, work in parallel and share progress daily in your Slack.',
    vs: ['3-month hire', 'Kick-off this week'],
    art: 'speed',
  },
];

export const SERVICES = [
  {
    id: '01',
    slug: 'product-design',
    title: 'Product UI/UX',
    headline: 'Interfaces that are simple to use and easy to build',
    body: 'Research, flows and pixel-perfect Figma for web apps, mobile apps and dashboards — designed with engineering constraints in mind from day one.',
    tags: ['Web apps', 'Mobile apps', 'Dashboards', 'Design systems', 'Desktop apps'],
    art: 'product',
  },
  {
    id: '02',
    slug: 'engineering',
    title: 'Full-stack engineering',
    headline: 'From Figma to production, written by seniors',
    body: 'We take products from design file to deployed — typed, tested and documented. No templates, no shortcuts, no AI slop.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'React Native', 'Supabase', 'PostgreSQL'],
    art: 'engineering',
  },
  {
    id: '03',
    slug: 'landing-pages',
    title: 'Landing pages',
    headline: 'Launch pages that convert, not just impress',
    body: 'Conversion-focused pages for SaaS and tech with custom visuals, motion and interaction — built to load fast and rank.',
    tags: ['Marketing pages', 'Waitlists', 'Product pages', 'Rive', 'Lottie'],
    art: 'landing',
  },
  {
    id: '04',
    slug: 'websites',
    title: 'Full websites',
    headline: 'Custom sites your team can actually edit',
    body: 'Marketing and CMS websites built from scratch in Framer, Webflow, Astro or Next.js — handed over with a CMS your team owns.',
    tags: ['Framer', 'Webflow', 'Astro', 'Next.js', 'Sanity', 'CMS'],
    art: 'websites',
  },
  {
    id: '05',
    slug: 'branding',
    title: 'Branding',
    headline: 'Identities with a system behind them',
    body: 'Logo, colour, typography and visual language — packaged into a brand portal your whole team can pull from.',
    tags: ['Logo', 'Typography', 'Colour systems', 'Brand portal', 'Pitch decks'],
    art: 'branding',
  },
];

export const PROCESS = [
  {
    num: '00',
    when: 'Day 0',
    title: 'Intro call',
    body: 'A 30-minute call to understand the product, the users and the deadline. You leave with a clear scope, timeline and quote.',
  },
  {
    num: '01',
    when: 'Week 1',
    title: 'Trial sprint',
    body: 'A paid, low-risk first week. Meet the team, see the process and get real deliverables before committing to more.',
  },
  {
    num: '02',
    when: 'Week 1–2',
    title: 'Discovery & flows',
    body: 'Audit, user flows and information architecture — the skeleton everything else hangs on.',
  },
  {
    num: '03',
    when: 'Week 2–4',
    title: 'Design',
    body: 'High-fidelity UI, design system and prototypes. Daily progress in Slack, reviews twice a week.',
  },
  {
    num: '04',
    when: 'Week 3–8',
    title: 'Build',
    body: 'Engineering starts in parallel with design. Preview links on every change so you can click, not imagine.',
  },
  {
    num: '05',
    when: 'Launch',
    title: 'Ship & scale',
    body: 'QA, performance and SEO passes, then launch. Stay on retainer to keep iterating, or take the keys — you own everything.',
  },
];

export const COMPARE = {
  cols: ['Slyke', 'In-house hire', 'Freelancers'],
  rows: [
    ['Time to start', 'Within days', 'Months to hire & onboard', 'Weeks to find a good one'],
    ['Talent', 'Senior specialists only', "One person's skill set", 'Varies a lot'],
    ['Range', 'Design, dev & motion on demand', 'Every new skill is a new hire', 'One skill each'],
    ['Speed', 'Whole team works in parallel', 'One task at a time', 'Squeezed around other clients'],
    ['Communication', 'Direct line to the lead, in Slack', 'You manage them', 'You manage each one'],
    ['Risk', 'Trial week, no lock-in', 'A hard hire to undo', 'Quality is a gamble'],
  ],
};

export const PLANS = [
  {
    name: 'Trial sprint',
    price: 'One week',
    note: 'Fixed fee · credited to your project',
    points: ['Meet the team & process', 'Real deliverables in 5 days', 'No long-term commitment', 'Clear plan for what comes next'],
    cta: 'Start with a trial',
  },
  {
    name: 'Project',
    price: 'Fixed scope',
    note: 'Quoted after the intro call',
    points: ['Discovery → design → build', 'Dedicated lead & PM', 'Preview links on every change', 'Full IP and code handover'],
    cta: 'Scope a project',
    featured: true,
  },
  {
    name: 'Partner',
    price: 'Monthly',
    note: 'Flat retainer · pause anytime',
    points: ['Embedded senior design + dev', 'Shared Slack channel', 'Continuous shipping', 'Priority turnaround'],
    cta: 'Talk retainers',
  },
];

/** Written as direct answers — these power the on-page FAQ and FAQPage schema (AEO). */
export const FAQ = [
  {
    q: 'What does Slyke do?',
    a: 'Slyke is a design and engineering partner for scale-ups and enterprise products. We design and build product UI/UX, landing pages, marketing websites and brand identities, and we engineer them into production with Next.js, Astro, React Native and TypeScript.',
  },
  {
    q: 'Who will I work with?',
    a: 'Senior designers and engineers only. You get a direct line to the lead designer and a hands-on project lead — the people on the first call are the people doing the work.',
  },
  {
    q: 'How do we work together?',
    a: 'We start with a 30-minute intro call, then a one-week trial sprint. After that we run in weekly cycles with daily updates in a shared Slack channel, twice-weekly reviews and preview links for every change.',
  },
  {
    q: 'Do you offer full-stack engineering?',
    a: 'Yes. We take products from Figma to production — front-end, back-end, databases, auth and integrations — using Next.js, Node.js, Supabase, PostgreSQL and React Native.',
  },
  {
    q: 'Can you work with our in-house team?',
    a: 'Yes. Most of our work is embedded alongside existing product and engineering teams. We adopt your tools, rituals and codebase conventions rather than imposing our own.',
  },
  {
    q: 'What if our priorities change mid-project?',
    a: 'That is normal for growing products. We plan in weekly cycles, so scope can be re-prioritised at any review without restarting the project.',
  },
  {
    q: 'How long does a project take?',
    a: 'A landing page typically takes 1–2 weeks, a full marketing site 3–6 weeks, and a product design plus build engagement 6–12 weeks depending on scope.',
  },
  {
    q: 'Who owns the work?',
    a: 'You do. All design files, source code, repositories and IP are transferred to you — no lock-in and no licence fees.',
  },
];

export const PRINCIPLES = [
  { k: 'Craft', v: 'Every pixel and every line of code is reviewed by a senior before it ships.' },
  { k: 'Clarity', v: 'Plain-English updates, visible progress, no surprises on scope or cost.' },
  { k: 'Speed', v: 'Design and engineering run in parallel so launches happen in weeks, not quarters.' },
  { k: 'Ownership', v: 'We treat your product like our own — and hand over every file when we are done.' },
];
