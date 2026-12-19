// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://sbalogun.com',
  integrations: [mdx()],
  trailingSlash: 'ignore',
  // Keep straight quotes, matching the rest of the site.
  markdown: { smartypants: false },
});
