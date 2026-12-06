import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FAQ, PROCESS, SERVICES, SITE } from '../site.config';

/** /llms.txt: a plain-text brief for AI answer engines (AEO). Generated from site content. */
export const GET: APIRoute = async () => {
  const work = (await getCollection('work', (p) => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const u = (p: string) => new URL(p, SITE.url).href;
  const txt = `# ${SITE.name}

> ${SITE.description}

${SITE.name} (${SITE.person}) is a ${SITE.tagline.toLowerCase()} Every project is designed and built end to end by the same person, from the first Figma frame to the production deploy, working directly with founders and in-house product teams.

- Website: ${u('/')}
- Contact: ${SITE.email}
- Start a project: ${u('/contact')}
- Availability: ${SITE.availability}

## Services
${SERVICES.map((s) => `- [${s.title}](${u(`/#${s.slug}`)}): ${s.body} (${s.tags.join(', ')})`).join('\n')}

## Process
${PROCESS.map((p) => `- ${p.when}, ${p.title}: ${p.body}`).join('\n')}

## Case studies
${work.map((p) => `- [${p.data.title}](${u(`/work/${p.id}`)}): ${p.data.summary} Industry: ${p.data.industry}. Services: ${p.data.services.join(', ')}.`).join('\n')}

## FAQ
${FAQ.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
- [Work](${u('/work')})
- [About](${u('/about')})
- [Contact](${u('/contact')})
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
