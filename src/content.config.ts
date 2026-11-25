import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Work / case studies.
 * One folder per project: src/content/work/<slug>/index.md + its images.
 * The folder name becomes the URL: /work/<slug>
 */
const work = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/work',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One-line summary used on cards, meta description and OG. */
      summary: z.string(),
      /** Folder-tab labels on top of the work card (keep to 2–3). */
      tags: z.array(z.string()).min(1).max(4),
      /** Filter category on /work */
      category: z.array(z.enum(['website', 'product', 'branding'])).min(1),
      services: z.array(z.string()),
      industry: z.string(),
      client: z.string().optional(),
      year: z.number().int(),
      duration: z.string().optional(),
      platform: z.string().optional(),
      liveUrl: z.string().url().optional(),
      cover: image(),
      coverAlt: z.string(),
      /** Lower numbers show first. */
      order: z.number().default(100),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      /** Brand colour for accents on the case study page. */
      accent: z.string().default('#0a5cfe'),
      highlights: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),
      /** Screens rendered in the "The work" section, in order. */
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            /** full = edge to edge, inset = framed box */
            layout: z.enum(['full', 'inset']).default('inset'),
          }),
        )
        .default([]),
    }),
});

export const collections = { work };
