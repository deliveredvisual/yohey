import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const step = z.object({ title: z.string(), text: z.string() });
const qa = z.object({ q: z.string(), a: z.string() });
// A plain line, or a named item with a short description
const item = z.union([z.string(), z.object({ title: z.string(), text: z.string() })]);

/**
 * One Markdown file per service per language:
 *   src/content/services/en/auction-buying.md
 *   src/content/services/ja/auction-buying.md
 * The file name is the URL slug and must match across languages.
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      short: z.string(),
      headline: z.string(),
      summary: z.string(),
      image: image(),
      imageAlt: z.string(),
      order: z.number(),
      // core = on Yohey's list; proposed = idea from the plan, not yet approved
      status: z.enum(['core', 'proposed']).default('core'),
      // private = car owners and drivers; business = brands, companies, media
      audience: z.enum(['private', 'business']).default('private'),
      included: z.array(item),
      process: z.array(step),
      pricing: z.string(),
      faq: z.array(qa).default([]),
      gallery: z.array(image()).default([]),
    }),
});

const builds = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/builds' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.string().optional(),
      country: z.string(),
      category: z.enum(['drift', 'import', 'shop']),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(image()).default([]),
      spec: z.array(z.string()).default([]),
      did: z.array(z.string()).default([]),
      quote: z.object({ text: z.string(), by: z.string() }).optional(),
      sample: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

export const collections = { services, builds };
