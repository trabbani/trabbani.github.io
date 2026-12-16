import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://trabbani.dev',
  // maths: $...$ inline and $$...$$ display, typeset at build time by KaTeX (no script runs in the reader's browser)
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { strict: false }]] },
  integrations: [mdx(), sitemap()],
});
