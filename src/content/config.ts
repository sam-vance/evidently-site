import { defineCollection, z } from 'astro:content';

const episodes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    format: z.enum(['Video essay', 'YouTube Live', 'Short clip']),
    topic: z.array(z.string()),
    runtime: z.string(),
    youtube_id: z.string().optional(),
    thumbnail: z.string().optional(),
    description: z.string(),
    featured: z.boolean().default(false),
    tint: z.enum(['blue', 'red', 'cream']).default('blue'),
  }),
});

export const collections = { episodes };
