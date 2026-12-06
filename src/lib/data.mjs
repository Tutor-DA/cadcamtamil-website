/**
 * Builds the site's courses from src/data/youtube.json (written by scripts/fetch-youtube.mjs).
 * Same grouping as the mobile app: one course per (language, category) with at least one playlist.
 */
import yt from '../data/youtube.json' with { type: 'json' };
import { CATEGORIES, CHANNELS, categoryOf, shortTitle } from '../data/categories.mjs';
import { moodleLink } from '../data/moodle-links.mjs';

export const youtube = yt;
export const videos = yt.videos;
export { shortTitle, CHANNELS };

/** Categories that lead to a certificate (assessed on the student portal). */
// Every course has a Moodle course with a practice test per chapter, a final assessment and a certificate.
const CERTIFICATE_KEYS = new Set(['autocad', 'solidworks', 'creo', 'nx', 'catia', 'fusion', 'gdt', 'drawing', 'cam', 'ansys',
  'challenge', 'shorts', 'careers', 'news', 'print3d', 'more']);

/**
 * Videos in no playlist ("loose") go to the category of their title, or, when that gives "more", of their title and the
 * first 200 characters of their description. LOOSE_FIX overrides the few that a description hashtag puts in the wrong
 * course (greetings and car clips tagged #challenge, the 'Cero 22' typo, '#3dprinting').
 */
const LOOSE_FIX = {
  creo: ['1FPlM32a5A8'],
  print3d: ['9fo1JHch--c'],
  more: ['AvEqs38QMTo', 'jt0-slKaAxo', 'P1e-HfJAWb4', '1gRP9KP5jwQ', 'ZIWzhFHKl2M', 'Yob2Lpbj1mg', 'dtTyoUU2_-w', 'EuEBwHK02NI',
    'I2QomEQ-syw', 'c9GDvbP_Mgk', 'ExpeGdhXYi4', '6J0uYzm0VFQ', 'mBb-FwSzciY', 'SUlqakD3wlg', 'oMNiRr2AWnM', 'Qkg4LBqz7GY',
    'zFGL7NskNlU', 'qmMK5pxJKAM', 'vgIZDyeFhXg'],
};
const fixOf = new Map(Object.entries(LOOSE_FIX).flatMap(([key, ids]) => ids.map((id) => [id, key])));
const inPlaylist = new Set(yt.channels.flatMap((ch) => ch.playlists.flatMap((p) => p.videos)));
const looseKey = (v) => {
  if (fixOf.has(v.id)) return fixOf.get(v.id);
  const key = categoryOf(v.title);
  return key === 'more' ? categoryOf(`${v.title} ${(v.description ?? '').slice(0, 200)}`) : key;
};
/** Course id of every loose video (`<key>` for Tamil, `en-<key>` for English), oldest first. */
export const looseCourse = Object.fromEntries(Object.values(yt.videos)
  .filter((v) => !inPlaylist.has(v.id))
  .sort((a, b) => a.published.localeCompare(b.published))
  .map((v) => [v.id, v.lang === 'ta' ? looseKey(v) : `en-${looseKey(v)}`]));

export const courses = yt.channels.flatMap((ch) =>
  CATEGORIES.map((cat) => {
    const id = ch.lang === 'ta' ? cat.key : `en-${cat.key}`;
    const playlists = ch.playlists
      .filter((p) => p.category === cat.key)
      .sort((a, b) => b.videos.length - a.videos.length);
    // The loose videos make one more chapter, after the real playlists.
    const loose = Object.keys(looseCourse).filter((v) => looseCourse[v] === id);
    if (loose.length) {
      playlists.push({
        id: `loose-${id}`, category: cat.key, description: '', videos: loose, thumb: yt.videos[loose.at(-1)].thumb,
        title: cat.key === 'more' ? cat.name : `More ${cat.name} videos`,
        titleTa: cat.key === 'more' ? cat.nameTa : `மேலும் ${cat.nameTa} வீடியோக்கள்`,
      });
    }
    const ids = [...new Set(playlists.flatMap((p) => p.videos))];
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
