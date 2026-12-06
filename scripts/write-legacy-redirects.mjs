/**
 * After `astro build`: writes a small redirect page at every old Blogger URL, so links shared
 * over the years and Google results keep working on the new site.
 *   /2026/06/some-post.html  -> /watch/<videoId>/   (1,015 of 1,033 posts)
 *   /p/<page>.html           -> matching new page
 *   /search/label/<label>    -> matching course
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES } from '../src/data/categories.mjs';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const SITE = 'https://www.cadcamtamil.in';
const BASE = (process.env.SITE_BASE || '').replace(/\/$/, '');
const posts = JSON.parse(await readFile(new URL('../src/data/legacy-posts.json', import.meta.url), 'utf8'));
const yt = JSON.parse(await readFile(new URL('../src/data/youtube.json', import.meta.url), 'utf8'));

const page = (to, title = 'Cad Cam Tamil') => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${title.replace(/</g, '&lt;')}</title><meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script></head>
<body><p>This page has moved: <a href="${to}">${SITE}${to}</a></p></body></html>`;

async function put(path, to, title) {
  const file = join(DIST, decodeURIComponent(path).replace(/^\//, ''));
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(BASE + to, title));
}

let n = 0;
for (const p of posts) {
  const to = p.videoId && yt.videos[p.videoId] ? `/watch/${p.videoId}/` : '/videos/';
  await put(p.path, to, p.title);
  n++;
}

const pages = {
  '/p/page-2.html': '/about/',
  '/p/sridhar.html': '/about/',
  '/p/contact-as.html': '/contact/',
  '/p/course.html': '/certification/',
  '/p/udemy.html': '/certification/',
  '/p/all-playlist.html': '/courses/',
  '/p/weekly-cad-challenge.html': '/courses/challenge/',
  '/p/autocad-online-course.html': '/courses/autocad/',
  '/p/autocad-drawing.html': '/courses/autocad/',
  '/p/solidorks-online-course.html': '/courses/solidworks/',
  '/p/solidworks-sheet-metal.html': '/courses/solidworks/',
  '/p/blog-page.html': '/courses/creo/',
  '/p/blog-page_16.html': '/courses/ansys/',
  '/p/webinar.html': '/courses/news/',
  '/p/prabaharant-webinars.html': '/courses/news/',
  '/p/sridharm-webinars.html': '/courses/news/',
  '/p/jobs.html': '/courses/careers/',
  '/p/2d-drawings.html': '/courses/drawing/',
  '/p/quiz.html': '/certification/',
  '/p/download.html': '/courses/',
  '/p/up-comming.html': '/videos/',
  '/p/com.html': '/videos/',
  '/p/media.html': '/videos/',
  '/p/poll.html': '/',
  '/p/c2021.html': '/courses/',
  '/p/drw1.html': '/courses/',
};
const courseIds = new Set(yt.channels.flatMap((ch) => ch.playlists.map((p) => (ch.lang === 'ta' ? p.category : `en-${p.category}`))));
for (const [from, to] of Object.entries(pages)) {
  const id = to.match(/^\/courses\/([^/]+)\//)?.[1];
  await put(from, id && !courseIds.has(id) ? '/courses/' : to);
  n++;
}

const labels = new Set(posts.flatMap((p) => p.labels));
for (const label of labels) {
  const cat = CATEGORIES.find((c) => c.match?.test(label));
  let id = cat ? (/english/i.test(label) ? `en-${cat.key}` : cat.key) : null;
  if (id && !courseIds.has(id)) id = cat && courseIds.has(cat.key) ? cat.key : null;
  const to = id ? `/courses/${id}/` : `/videos/?q=${encodeURIComponent(label)}`;
  await put(`/search/label/${label}.html`, to, label);
  n++;
}
console.log(`Wrote ${n} redirect pages for old Blogger URLs`);
