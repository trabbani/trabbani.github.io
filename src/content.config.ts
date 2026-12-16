import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    status: z.enum(['draft', 'wip', 'done']).default('wip'),
    youtube: z.string().optional(), // video id, embedded at the top of the post
  }),
});

export const collections = { posts };
