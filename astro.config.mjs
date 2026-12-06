import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.cadcamtamil.in',
  // Sub-path while the site is served at tutor-da.github.io/cadcamtamil-website (set by the workflow).
  // Empty after the domain switch (public/CNAME present).
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: { inlineStylesheets: 'auto' },
});
