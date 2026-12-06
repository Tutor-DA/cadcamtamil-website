/**
 * Builds the site's courses from src/data/youtube.json (written by scripts/fetch-youtube.mjs).
 * Same grouping as the mobile app: one course per (language, category) with at least one playlist.
 */
import yt from '../data/youtube.json' with { type: 'json' };
import { CATEGORIES, CHANNELS, shortTitle } from '../data/categories.mjs';
import { moodleLink } from '../data/moodle-links.mjs';

export const youtube = yt;
export const videos = yt.videos;
export { shortTitle, CHANNELS };

/** Categories that lead to a certificate (assessed on the student portal). */
// Every course has a Moodle course with a practice test per chapter, a final assessment and a certificate.
const CERTIFICATE_KEYS = new Set(['autocad', 'solidworks', 'creo', 'nx', 'catia', 'fusion', 'gdt', 'drawing', 'cam', 'ansys',
  'challenge', 'shorts', 'careers', 'news', 'print3d', 'more']);

export const courses = yt.channels.flatMap((ch) =>
  CATEGORIES.map((cat) => {
    const playlists = ch.playlists
      .filter((p) => p.category === cat.key)
      .sort((a, b) => b.videos.length - a.videos.length);
    const ids = [...new Set(playlists.flatMap((p) => p.videos))];
    const id = ch.lang === 'ta' ? cat.key : `en-${cat.key}`;
    return {
      id,
      key: cat.key,
      name: cat.name,
      nameTa: cat.nameTa ?? cat.name,
      subtitle: cat.subtitle,
      subtitleTa: cat.subtitleTa ?? cat.subtitle,
      software: cat.software,
      lang: ch.lang,
      langLabel: ch.label,
      langLabelTa: ch.lang === 'ta' ? 'தமிழ்' : 'ஆங்கிலம்',
      channel: ch,
      playlists,
      videoCount: ids.length,
      thumb: playlists[0]?.thumb || (ids[0] && yt.videos[ids[0]]?.thumb) || '',
      certificate: CERTIFICATE_KEYS.has(cat.key),
      moodle: moodleLink(id),
    };
  }).filter((c) => c.playlists.length),
);

export const getCourse = (id) => courses.find((c) => c.id === id);

/** Course and playlist a video belongs to (first match: biggest playlist of the earliest course). */
const homeOf = new Map();
for (const c of courses) {
  for (const p of c.playlists) {
    for (const v of p.videos) if (!homeOf.has(v)) homeOf.set(v, { course: c, playlist: p });
  }
}
export const videoHome = (id) => homeOf.get(id);

/** Category key for a free-text label (old blog labels). */
export function courseForLabel(label, lang = 'ta') {
  const cat = CATEGORIES.find((c) => c.match?.test(label));
  if (!cat) return null;
  const isEn = /english/i.test(label) || lang === 'en';
  return getCourse(isEn ? `en-${cat.key}` : cat.key) ?? getCourse(cat.key) ?? null;
}

export const totals = {
  videos: Object.keys(yt.videos).length,
  playlists: yt.channels.reduce((n, c) => n + c.playlists.length, 0),
  subscribers: yt.channels.reduce((n, c) => n + (c.subscribers || 0), 0),
  views: yt.channels.reduce((n, c) => n + (c.views || 0), 0),
};

export const latest = (lang = 'ta', n = 8) =>
  (yt.channels.find((c) => c.lang === lang)?.latest ?? []).slice(0, n).map((id) => yt.videos[id]);

export function compact(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M`;
  if (n >= 1e3) return `${Math.round(n / 1e3)}K`;
  return String(n);
}

export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const fmtDateTa = (iso) =>
  new Date(iso).toLocaleDateString('ta-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Video description as safe HTML: escaped, links clickable, line breaks kept. */
export function descriptionHtml(text = '') {
  return esc(text)
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" rel="nofollow noopener" target="_blank">$1</a>')
    .replace(/\n/g, '<br>');
}

/** First sentence-ish of a description, for meta tags and cards. */
export function summary(text = '', max = 155) {
  const t = text.replace(/https?:\/\/\S+/g, '').replace(/#\S+/g, '').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t;
}
