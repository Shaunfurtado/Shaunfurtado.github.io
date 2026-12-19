import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: ['*.md', '*.mdx'] }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().optional().default(false),
    publishAt: z.coerce.date().optional(),
    tags: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { blog };
