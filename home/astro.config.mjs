// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://olda.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // The theme and the post list are read from ../blog.
  vite: { server: { fs: { allow: ['..'] } } },
});
