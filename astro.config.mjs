import { defineConfig } from 'astro/config';
import { rename } from 'node:fs/promises';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://gabrielchen.me',
  output: 'static',
  integrations: [mdx(), {
    name: 'localized-404',
    hooks: {
      // Cloudflare serves the closest 404.html in the requested directory.
      'astro:build:done': async ({ dir }) => {
        await rename(new URL('zh/404/index.html', dir), new URL('zh/404.html', dir));
      },
    },
  }],
});
