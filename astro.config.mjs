// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeFigures from './src/plugins/rehype-figures.mjs';

// When you buy a domain, change `site` to it (e.g. 'https://corentinlelionferlet.com')
// and put the same domain (without https://) in public/CNAME.
export default defineConfig({
  site: 'https://dexorv0.github.io',
  integrations: [sitemap()],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeFigures] }),
  },
});
