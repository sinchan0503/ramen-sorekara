import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    emoji: z.string().default('🍜'),
    image: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    lat: z.number().optional(),
    lng: z.number().optional(),
    shopName: z.string().optional(),
    imagePosition: z.string().optional(),
    ogImage: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
  }),
});

export const collections = { blog };
