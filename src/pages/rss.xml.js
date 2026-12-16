import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = await getCollection('posts', p => p.data.status !== 'draft');
  return rss({
    title: 'trabbani.dev',
    description: 'Notes, courses and experiments by Tarek Rabbani.',
    site: context.site,
    items: posts.map(p => ({ title: p.data.title, pubDate: p.data.date, description: p.data.summary, link: `/posts/${p.id}/` })),
  });
}
