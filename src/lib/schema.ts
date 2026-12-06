import { FAQ, SERVICES, SITE } from '../site.config';

const abs = (p: string) => new URL(p, SITE.url).href;
export const ORG_ID = `${SITE.url}/#org`;

/** The site owner: a Person (portfolio), keyed as ORG_ID so existing references keep resolving. */
export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': ORG_ID,
  name: SITE.person,
  alternateName: SITE.name,
  jobTitle: SITE.jobTitle,
  url: SITE.url,
  image: abs('/og.png'),
  description: SITE.description,
  email: SITE.email,
  knowsAbout: ['Full-stack engineering', 'Web development', 'TypeScript', 'Next.js', 'Astro', 'Node.js', 'PostgreSQL', 'React Native', 'Product design', 'UI/UX design', 'Design systems', 'Landing pages', 'Branding'],
  sameAs: Object.values(SITE.socials).filter((u) => !/\.com\/$/.test(u)),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Engineering & design services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.body, provider: { '@id': ORG_ID } },
    })),
  },
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  publisher: { '@id': ORG_ID },
  inLanguage: SITE.locale,
});

export const faqPage = (items = FAQ) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.path) })),
});

export const caseStudy = (p: { title: string; summary: string; path: string; image: string; year: number; services: string[]; industry: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': `${abs(p.path)}#work`,
  name: p.title,
  headline: `${p.title} case study`,
  abstract: p.summary,
  description: p.summary,
  url: abs(p.path),
  image: abs(p.image),
  dateCreated: String(p.year),
  genre: p.industry,
  keywords: p.services.join(', '),
  creator: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
});

export const collectionPage = (items: { title: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: `Work | ${SITE.name}`,
  url: abs('/work'),
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(it.path), name: it.title })),
  },
});
