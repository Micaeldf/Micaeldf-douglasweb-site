import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    categoria: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    author: z.string().default('Douglas Web')
  })
});

export const collections = { blog };
