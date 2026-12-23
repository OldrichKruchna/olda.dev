import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The blog's posts, read straight from its folder so the main page can list the latest ones.
// Only the fields used here; blog/src/content.config.ts holds the full schema.
const posts = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*'], base: '../blog/src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
