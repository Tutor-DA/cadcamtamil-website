import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Upload dates, so every /watch/<id>/ page in the sitemap carries a lastmod.
const yt = JSON.parse(readFileSync(new URL('./src/data/youtube.json', import.meta.url), 'utf8'));
const builtAt = new Date().toISOString();
const NOT_IN_SITEMAP = /\/(404|enrol|welcome)(\/|$)/;

export default defineConfig({
  site: 'https://www.cadcamtamil.in',
  // Sub-path while the site is served at tutor-da.github.io/cadcamtamil-website (set by the workflow).
  // Empty after the domain switch (public/CNAME present).
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !NOT_IN_SITEMAP.test(new URL(page).pathname),
      serialize(item) {
        const m = /\/watch\/([^/]+)\/?$/.exec(new URL(item.url).pathname);
        const published = m && yt.videos[m[1]]?.published;
        item.lastmod = published || builtAt;
        return item;
      },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
