import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  integrations: [mdx(), react(), sitemap()],
  vite: {
    css: {
      postcss: {
        plugins: [],
      },
    },
  },
});
