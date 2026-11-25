# Slyke — portfolio

Static Astro site. Zero UI frameworks, ~12 KB of JS total, images auto-optimised to AVIF/WebP.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # → dist/
npm run preview
```

## Edit site copy

All copy lives in **`src/site.config.ts`**: brand, domain, email, availability badge, nav, hero, stats, services, process, comparison table, plans, FAQ and principles. Change it there and every page updates (including JSON-LD and `/llms.txt`).

Set `SITE.url` to your real domain before deploying, since it feeds canonical URLs, the sitemap and OG tags.
Set `SITE.formEndpoint` (Formspree, Basin, etc.) to have the contact form POST. If you leave it empty, the form opens a pre-filled email instead.

## Add or edit a project

Each project is one folder:

```
src/content/work/<slug>/
  index.md        ← metadata + story
  cover.webp      ← work-card thumbnail (ratio 1600×1150)
  01-hero.webp …  ← gallery screens
```

The folder name becomes the URL (`/work/<slug>`). Frontmatter fields are validated in `src/content.config.ts`:

| field | notes |
|---|---|
| `title`, `summary` | summary is used on cards, meta description and llms.txt |
| `tags` | 1–4 folder tabs shown on top of the card |
| `category` | any of `website`, `product`, `branding` (drives /work filters) |
| `services`, `industry`, `year`, `duration`, `platform`, `client`, `liveUrl` | meta grid |
| `cover`, `coverAlt` | relative path, e.g. `./cover.webp` |
| `order` | lower = earlier; `featured: true` shows it on the home page (top 4) |
| `accent` | brand colour used for the progress bar, numbers and captions |
| `highlights` | `[{ value, label }]` stat boxes |
| `gallery` | `[{ src, alt, caption, layout: full \| inset }]` |
| `draft: true` | hides the project everywhere |

Write the story in Markdown below the frontmatter. Each `##` heading appears in the "On this page" sidebar automatically.

### Cutting a full-page screenshot into sections

1. Put the export in `/raw` (git-ignored).
2. Add an entry to `scripts/slices.config.mjs` with `[name, yStart, yEnd]` pixel ranges. Cut on the blank bands between sections.
3. Run `npm run slice` (or `npm run slice -- <slug>`). WebP files land in `src/content/work/<slug>/`.

## Brand assets

`node scripts/brand-assets.mjs` regenerates `public/favicon.svg`, `apple-touch-icon.png` and `og.png`.
The accent colour is `--accent` in `src/styles/global.css` plus the palette in `src/scripts/pixels.ts` (and `pixelButton.ts`).

## SEO / AEO

- Per-page title, description, canonical, Open Graph and Twitter tags (`src/layouts/Base.astro`)
- JSON-LD: ProfessionalService with an offer catalogue, WebSite, FAQPage, BreadcrumbList, CollectionPage, CreativeWork per case study, AboutPage and ContactPage (`src/lib/schema.ts`)
- `sitemap-index.xml`, `robots.txt` (AI crawlers allowed) and `/llms.txt`, all generated from content
- FAQ uses native `<details>` so answers are always in the HTML

## Motion

| effect | where |
|---|---|
| Pixel-grid cursor field (cells rise in, then push away from the pointer with spring physics) | `src/scripts/heroGrid.ts` |
| Pixel-flood buttons with rolling letters (`data-btn`) | `src/scripts/pixelButton.ts` |
| Ambient pixel fields (`<canvas data-pixels="rise\|bars\|wave\|stack">`) | `src/scripts/pixelField.ts` |
| Scroll reveals (`data-rise`), SVG line drawing (`data-draw`), counters (`data-count`), sticky process timeline, cursor label (`data-cursor`) | `src/scripts/main.ts` |
| Animated vector illustrations | `src/components/Art.astro` |
| Scroll-driven image settle on case studies | CSS `animation-timeline: view()` |

All motion respects `prefers-reduced-motion`, and every canvas pauses when it is off-screen.
