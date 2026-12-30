import {origin} from './src/data/origin'
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { createReadStream, existsSync } from 'node:fs';
import { resolve, sep } from 'node:path';

export default defineConfig({
  site: origin,
  output: 'static',
  trailingSlash: 'never',
  integrations: [mdx(), react(), sitemap()],
  vite: {
    plugins: [{
      name: 'local-pagefind',
      configureServer(server) {
        server.middlewares.use('/pagefind', (request, response, next) => {
          const root = resolve('dist/pagefind');
          const file = resolve(root, '.' + new URL(request.url || '/', 'http://localhost').pathname);
          if (!file.startsWith(root + sep) || !existsSync(file)) return next();
          const types: Record<string, string> = {
            js: 'text/javascript', css: 'text/css', wasm: 'application/wasm',
          };
          response.setHeader('Content-Type', types[file.split('.').pop()!] || 'application/octet-stream');
          createReadStream(file).on('error', () => response.destroy()).pipe(response);
        });
      },
    }],
  },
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
