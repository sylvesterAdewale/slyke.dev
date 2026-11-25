import type { APIRoute } from 'astro';

/** Allow all crawlers, including AI answer engines, and point them at the sitemap + llms.txt. */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://slyke.dev');
  const body = `User-agent: *
Allow: /

# AI answer engines are welcome
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${new URL('sitemap-index.xml', base).href}
# LLM summary: ${new URL('llms.txt', base).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
