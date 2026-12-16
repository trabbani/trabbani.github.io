import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPICS, type Topic } from '../topics';

export type Post = CollectionEntry<'posts'>;
export const fmt = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const kind = (p: Post) => (p.data.youtube ? 'film' : 'note');
export const thumb = (p: Post) => p.data.poster ?? (p.data.youtube ? `https://i.ytimg.com/vi/${p.data.youtube}/hqdefault.jpg` : undefined);

export async function posts(): Promise<Post[]> {
  return (await getCollection('posts', (p) => p.data.status !== 'draft'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Topics appear only once at least one post names them, in the order of src/topics.ts.
export function liveTopics(all: Post[]): (Topic & { count: number; films: number })[] {
  return TOPICS.map((t) => {
    const mine = all.filter((p) => p.data.topic === t.slug);
    return { ...t, count: mine.length, films: mine.filter((p) => kind(p) === 'film').length };
  }).filter((t) => t.count > 0);
}
