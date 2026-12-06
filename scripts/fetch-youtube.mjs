/**
 * Pulls every public playlist and video of both Cad Cam Tamil channels from the
 * YouTube Data API and writes src/data/youtube.json, which the site is built from.
 *
 *   YT_API_KEY=... node scripts/fetch-youtube.mjs
 *
 * In GitHub Actions the key comes from the repository secret YT_API_KEY (a key restricted
 * to the YouTube Data API). Cost: about 150 quota units per run (free limit 10,000/day).
 * Optional YT_ANDROID_PACKAGE / YT_ANDROID_CERT send the Android headers when the key is
 * Android-restricted (the mobile app's key).
 */
import { writeFile } from 'node:fs/promises';
import { CHANNELS, categoryOf } from '../src/data/categories.mjs';

const KEY = process.env.YT_API_KEY;
if (!KEY) {
  console.log('YT_API_KEY not set: keeping the committed src/data/youtube.json');
  process.exit(0);
}
const headers = {};
if (process.env.YT_ANDROID_PACKAGE) headers['X-Android-Package'] = process.env.YT_ANDROID_PACKAGE;
if (process.env.YT_ANDROID_CERT) headers['X-Android-Cert'] = process.env.YT_ANDROID_CERT;

async function api(path, params) {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  for (const [k, v] of Object.entries({ ...params, key: KEY })) url.searchParams.set(k, v);
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function all(path, params, max = 100) {
  const items = [];
  let pageToken;
  for (let i = 0; i < max; i++) {
    const r = await api(path, { ...params, maxResults: 50, ...(pageToken ? { pageToken } : {}) });
    items.push(...r.items);
    pageToken = r.nextPageToken;
    if (!pageToken) break;
  }
  return items;
}

const thumb = (t) => (t?.medium ?? t?.high ?? t?.default)?.url ?? '';
const isPublic = (it) => it.snippet.title !== 'Private video' && it.snippet.title !== 'Deleted video' && it.status?.privacyStatus !== 'private';

const videos = {}; // id -> { id, title, description, published, thumb, lang }
const out = { fetchedAt: new Date().toISOString(), channels: [] };

for (const ch of CHANNELS) {
  const info = (await api('channels', { part: 'snippet,statistics', id: ch.id })).items[0];
  const uploads = await all('playlistItems', { part: 'snippet,status', playlistId: 'UU' + ch.id.slice(2) });
  const latest = [];
  for (const it of uploads.filter(isPublic)) {
    const id = it.snippet.resourceId.videoId;
    videos[id] ??= {
      id,
      title: it.snippet.title,
      description: it.snippet.description,
      published: it.snippet.publishedAt,
      thumb: thumb(it.snippet.thumbnails),
      lang: ch.lang,
    };
    latest.push(id);
  }
  const pls = await all('playlists', { part: 'snippet,contentDetails,status', channelId: ch.id });
  const playlists = [];
  for (const p of pls) {
    if (p.status?.privacyStatus && p.status.privacyStatus !== 'public') continue;
    const items = (await all('playlistItems', { part: 'snippet,status', playlistId: p.id }, 10)).filter(isPublic);
    const ids = [];
    for (const it of items) {
      const id = it.snippet.resourceId.videoId;
      videos[id] ??= {
        id,
        title: it.snippet.title,
        description: it.snippet.description,
        published: it.snippet.publishedAt,
        thumb: thumb(it.snippet.thumbnails),
        lang: ch.lang,
      };
      ids.push(id);
    }
    if (!ids.length) continue;
    playlists.push({
      id: p.id,
      title: p.snippet.title,
      description: p.snippet.description,
      thumb: thumb(p.snippet.thumbnails),
      category: categoryOf(p.snippet.title),
      videos: ids,
    });
  }
  out.channels.push({
    ...ch,
    subscribers: Number(info.statistics.subscriberCount || 0),
    videoCount: latest.length,
    views: Number(info.statistics.viewCount || 0),
    latest, // every public upload id, newest first
    playlists,
  });
  console.log(`${ch.label}: ${latest.length} videos, ${playlists.length} playlists`);
}
out.videos = videos;
await writeFile(new URL('../src/data/youtube.json', import.meta.url), JSON.stringify(out));
console.log(`Saved ${Object.keys(videos).length} videos`);
