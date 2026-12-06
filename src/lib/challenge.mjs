/**
 * Weekly CAD Challenge: one drawing a week, in order, from public/challenge/drawings/.
 *
 * Add drawings: put image files (png, jpg, webp, svg) in public/challenge/drawings/, named so they sort
 * in the order you want, e.g. 001-flange.png, 002-bracket.png … 200-gear-housing.png.
 * The part after the number becomes the title ("flange" -> "Flange"). After the last one it starts again.
 *
 * Until that folder has images, the challenge uses the Weekly CAD Challenge videos from YouTube.
 */
import fs from 'node:fs';
import path from 'node:path';
import { courses, videos } from './data.mjs';

/** Week 1 starts on this Monday (IST). A new drawing appears every Monday 00:00 IST. */
export const CHALLENGE_START = '2026-11-30';

const DIR = path.join(process.cwd(), 'public', 'challenge', 'drawings');
const IMG = /\.(png|jpe?g|webp|gif|svg)$/i;

const title = (file, n) => {
  const t = file.replace(IMG, '').replace(/^\d+[\s._-]*/, '').replace(/[_-]+/g, ' ').trim();
  return t ? t[0].toUpperCase() + t.slice(1) : `Drawing ${n}`;
};

function fromFolder() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => IMG.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f, i) => ({ img: `/challenge/drawings/${encodeURIComponent(f)}`, title: title(f, i + 1), file: f }));
}

function fromVideos() {
  const ids = [...new Set(courses.filter((c) => c.key === 'challenge').flatMap((c) => c.playlists.flatMap((p) => p.videos)))];
  return ids
    .map((id) => videos[id])
    .filter((v) => v && /weekly\s*cad\s*challenge|\bwcc\b/i.test(v.title) && !/giveaway|live|winner|result|playlist|\bmrs?\.|\bms\./i.test(v.title))
    .sort((a, b) => a.published.localeCompare(b.published))
    .map((v) => ({ img: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, title: v.title, video: v.id }));
}

const folder = fromFolder();
export const usingVideos = folder.length === 0;
export const drawings = usingVideos ? fromVideos() : folder;
