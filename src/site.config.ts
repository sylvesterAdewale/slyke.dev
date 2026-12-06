/**
 * Site-wide content & settings. Edit copy here; every page reads from this file.
 * Projects live in src/content/work/<slug>/index.md (see README).
 */

export const SITE = {
  name: 'Slyke',
  person: 'Sylvester Adewale', // ← your full name (feeds the Person JSON-LD)
  jobTitle: 'Full-stack software engineer',
  url: 'https://slyke.dev', // ← change to your real domain
  title: 'Slyke | Full-stack software engineer with an eye for design',
  description:
    'Slyke is a full-stack software engineer who is intentional about design. Web apps, product UI/UX, landing pages and websites, designed and built end to end, from Figma to production.',
  tagline: 'Full-stack software engineer, intentional about design.',
  locale: 'en',
  email: 'hello@slyke.dev', // ← change
  bookingUrl: '/contact',
  availability: 'Taking 2 new projects for Q1 2027',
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
  eyebrow: 'Full-stack engineer · Design-minded',
  /** How the name is said: shown as IPA, spoken by the browser's voice on click */
  ipa: '/sliːk/',
  sayAs: 'sleek',
  title: ['I engineer products', 'that feel designed'],
  lead: 'I design the interface, write the code and ship it to production, so what you approve in Figma is exactly what your users get.',
  chips: [
    'Web apps',
    'Product UI/UX',
    'Design systems',
    'APIs & databases',
    'Landing pages',
    'Marketing sites',
    'Mobile apps',
    'Figma → Next.js',
    'Dashboards',
    'Motion & interaction',
  ],
};

export const STATS = [
  { value: 100, suffix: '%', label: 'Of the work done by me, no hand-offs' },
  { value: 7, suffix: ' days', label: 'From first call to first deliverable' },
  { value: 1, suffix: ' person', label: 'Design and engineering, same hands' },
];

/** Tools I build with. `icon` is a key in src/components/ToolIcon.astro (Simple Icons, rendered one colour). */
export const STACK = [
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'React Native', icon: 'react' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Astro', icon: 'astro' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Claude', icon: 'claude' },
  { name: 'Figma', icon: 'figma' },
  { name: 'Framer', icon: 'framer' },
  { name: 'Rive', icon: 'rive' },
] as const;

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
    title: 'One person, start to finish',
    body: 'No hand-offs to juniors or subcontractors. The person on the first call is the one designing the screens and writing the code.',
    vs: ['Hand-off chain', 'Same person'],
    art: 'senior',
  },
  {
    id: 'D/02',
    title: 'Design and code, one head',
    body: 'I design with the build in mind and build with the design in mind, so nothing gets lost between a designer and a developer.',
    vs: ['Split vendors', 'One engineer'],
    art: 'oneteam',
  },
  {
    id: 'D/03',
    title: 'Days to start, not months',
    body: 'Skip the hiring cycle. I can kick off within days and share progress daily in your Slack.',
    vs: ['3-month hire', 'Kick-off this week'],
    art: 'speed',
  },
];

export const SERVICES = [
  {
    id: '01',
    slug: 'engineering',
    title: 'Full-stack engineering',
    headline: 'From Figma to production, properly engineered',
    body: 'I take products from design file to deployed: typed, tested and documented, with a sensible architecture and no template shortcuts.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'APIs', 'Supabase', 'PostgreSQL'],
    art: 'engineering',
  },
  {
    id: '02',
    slug: 'product-design',
    title: 'Product UI/UX',
    headline: 'Interfaces that are simple to use and easy to build',
    body: 'Research, flows and pixel-perfect Figma for web apps, mobile apps and dashboards. I design with engineering constraints in mind, because I am the one building it.',
    tags: ['Web apps', 'Mobile apps', 'Dashboards', 'Design systems', 'Desktop apps'],
    art: 'product',
  },
  {
    id: '03',
    slug: 'landing-pages',
    title: 'Landing pages',
    headline: 'Launch pages for SaaS and tech products',
    body: 'Custom visuals, motion and interaction on a page that loads fast, ranks well and makes the product easy to understand.',
    tags: ['Marketing pages', 'Waitlists', 'Product pages', 'Rive', 'Lottie'],
    art: 'landing',
  },
  {
    id: '04',
    slug: 'websites',
    title: 'Full websites',
    headline: 'Custom sites your team can edit',
    body: 'Marketing and CMS websites built from scratch in Astro, Next.js, Framer or Webflow, handed over with a CMS your team owns.',
    tags: ['Astro', 'Next.js', 'Framer', 'Webflow', 'Sanity', 'CMS'],
    art: 'websites',
  },
  {
    id: '05',
    slug: 'branding',
    title: 'Branding',
    headline: 'Identities with a system behind them',
    body: 'Logo, colour, typography and visual language, packaged into a brand portal your whole team can pull from.',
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
    body: 'A paid, low-risk first week. See how I work and get real deliverables before committing to more.',
  },
  {
    num: '02',
    when: 'Week 1–2',
    title: 'Discovery & flows',
    body: 'Audit, user flows and information architecture: the skeleton everything else hangs on.',
  },
  {
    num: '03',
    when: 'Week 2–4',
    title: 'Design',
    body: 'High-fidelity UI, a design system and prototypes. Daily progress in Slack, reviews twice a week.',
  },
  {
    num: '04',
    when: 'Week 3–8',
    title: 'Build',
    body: 'Engineering starts alongside design. Every change gets a preview link, so you can click instead of imagine.',
  },
  {
    num: '05',
    when: 'Launch',
    title: 'Ship & scale',
    body: 'QA, performance and SEO passes, then launch. Keep me on retainer to keep iterating, or take the keys. You own everything.',
  },
];

export const COMPARE = {
  cols: ['Working with me', 'Agency', 'Designer + developer'],
  rows: [
    ['Time to start', 'Within days', 'Weeks of sales calls and onboarding', 'Two people to find and align'],
    ['Who does the work', 'Me, start to finish', 'Often handed to juniors', 'Two people, two sets of taste'],
    ['Design to code', 'Same person, nothing lost', 'Hand-off between teams', 'Hand-off between people'],
    ['Communication', 'Direct line, in Slack', 'Through an account manager', 'You manage both'],
    ['Cost', 'No agency overhead', 'Overhead baked into the rate', 'Two rates to pay'],
    ['Risk', 'Trial week, no lock-in', 'Long contracts', 'Quality is a gamble'],
  ],
};

export const PLANS = [
  {
    name: 'Trial sprint',
    price: 'One week',
    note: 'Fixed fee · credited to your project',
    points: ['See how I work', 'Real deliverables in 5 days', 'No long-term commitment', 'Clear plan for what comes next'],
    cta: 'Start with a trial',
  },
  {
    name: 'Project',
    price: 'Fixed scope',
    note: 'Quoted after the intro call',
    points: ['Discovery → design → build', 'One point of contact: me', 'Preview links on every change', 'Full IP and code handover'],
    cta: 'Scope a project',
    featured: true,
  },
  {
    name: 'Partner',
    price: 'Monthly',
    note: 'Flat retainer · pause anytime',
    points: ['Ongoing design + engineering', 'Shared Slack channel', 'Continuous shipping', 'Priority turnaround'],
    cta: 'Talk retainers',
  },
];

/** Written as direct answers; these power the on-page FAQ and FAQPage schema (AEO). */
export const FAQ = [
  {
    q: 'What do you do?',
    a: "I'm a full-stack software engineer with a strong design practice. I design and build web apps, product interfaces, landing pages and marketing sites, and take them to production with Next.js, Astro, React Native, TypeScript and PostgreSQL.",
  },
  {
    q: 'Who will I work with?',
    a: 'Me. I run the project end to end, from the first call to the last deploy. No account managers and no hand-offs to juniors.',
  },
  {
    q: 'How do we work together?',
    a: 'We start with a 30-minute intro call, then a one-week trial sprint. After that I work in weekly cycles with daily updates in a shared Slack channel, twice-weekly reviews and a preview link for every change.',
  },
  {
    q: 'Do you handle the back-end too?',
    a: 'Yes. Front-end, back-end, databases, auth and integrations, using Next.js, Node.js, Supabase, PostgreSQL and React Native.',
  },
  {
    q: 'Can you work with our in-house team?',
    a: 'Yes. I often work alongside existing product and engineering teams, and I adopt your tools, rituals and codebase conventions rather than imposing my own.',
  },
  {
    q: 'What if our priorities change mid-project?',
    a: 'That is normal for growing products. I plan in weekly cycles, so scope can be re-prioritised at any review without restarting the project.',
  },
  {
    q: 'How long does a project take?',
    a: 'A landing page typically takes 1–2 weeks, a full marketing site 3–6 weeks, and a product design plus build engagement 6–12 weeks depending on scope.',
  },
  {
    q: 'Who owns the work?',
    a: 'You do. All design files, source code, repositories and IP are transferred to you, with no lock-in and no licence fees.',
  },
];

export const PRINCIPLES = [
  { k: 'Craft', v: 'I review every screen and every line of code before it ships.' },
  { k: 'Clarity', v: 'Plain-English updates, visible progress, no surprises on scope or cost.' },
  { k: 'Speed', v: 'Design and engineering happen together, so launches take weeks, not quarters.' },
  { k: 'Ownership', v: 'You own the work. I hand over every file, repo and account when we are done.' },
];
