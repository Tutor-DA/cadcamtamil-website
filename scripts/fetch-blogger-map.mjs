/**
 * One-time: reads the public Blogger feed of www.cadcamtamil.in and maps every old post URL
 * (/2026/06/some-post.html) to the YouTube video it shows. The build writes a small redirect page
 * at each old path, so old links and Google results land on the new video page.
 *
 *   node scripts/fetch-blogger-map.mjs   -> src/data/legacy-posts.json
 */
import { writeFile } from 'node:fs/promises';

const BASE = 'https://www.cadcamtamil.in/feeds/posts/default';
const out = [];
let start = 1;
let total = Infinity;
while (start <= total) {
  const res = await fetch(`${BASE}?alt=json&max-results=150&start-index=${start}`);
  const feed = (await res.json()).feed;
  total = Number(feed['openSearch$totalResults'].$t);
  const entries = feed.entry ?? [];
  if (!entries.length) break;
  for (const e of entries) {
    const href = e.link.find((l) => l.rel === 'alternate')?.href;
    if (!href) continue;
    const html = e.content?.$t ?? e.summary?.$t ?? '';
    const m = html.match(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/);
    out.push({
      path: new URL(href).pathname,
      title: e.title.$t,
      videoId: m ? m[1] : null,
      labels: (e.category ?? []).map((c) => c.term),
    });
  }
  start += entries.length;
}
await writeFile(new URL('../src/data/legacy-posts.json', import.meta.url), JSON.stringify(out, null, 0));
console.log(`${out.length} posts, ${out.filter((p) => p.videoId).length} with a video`);
