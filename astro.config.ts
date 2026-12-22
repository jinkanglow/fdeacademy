import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fdeacademy.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [mdx(), react(), sitemap()],
  redirects: {
    '/': '/en',
    '/about': '/en/about',
    '/glossary': '/en/glossary',
    '/search': '/en/search',
    '/start': '/en/start',
    '/learn': '/en/learn',
    '/explore': '/en/explore',
    '/workflow': '/en/workflow',
    '/tracks': '/en/tracks',
  },
});
