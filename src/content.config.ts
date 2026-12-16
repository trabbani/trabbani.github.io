import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TOPICS } from './topics';
import { SERIES } from './series';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    dek: z.string().optional(),     // one-line subtitle under the title
    status: z.enum(['draft', 'wip', 'done']).default('wip'),
    youtube: z.string().optional(), // video id, embedded at the top of the post
    topic: z.enum(TOPICS.map((t) => t.slug) as [string, ...string[]]).optional(), // one topic per post (src/topics.ts)
    series: z.enum(SERIES.map((s) => s.slug) as [string, ...string[]]).optional(), // src/series.ts: posts that solve one problem
    part: z.number().optional(),    // its place in the series, from 1
    minutes: z.number().optional(), // video length
    poster: z.string().optional(),  // /posters/<slug>.jpg; else YouTube's thumbnail
  }),
});

export const collections = { posts };
