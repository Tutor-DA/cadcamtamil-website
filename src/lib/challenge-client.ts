/** Browser side of the Weekly CAD Challenge (popup and /challenge/ page). */
export type Drawing = { img: string; title: string; video?: string; file?: string };
export type Manifest = { start: string; items: Drawing[] };

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const WEEK = 7 * 24 * 3600 * 1000;

export const loadManifest = (): Promise<Manifest> => fetch(`${BASE}/challenge/drawings.json`).then((r) => r.json());

/** 0 for the first week (also before the start date). */
export const weekIndex = (start: string, now = Date.now()) =>
  Math.max(0, Math.floor((now - Date.parse(`${start}T00:00:00+05:30`)) / WEEK));

export const drawingFor = (m: Manifest, week: number) => m.items[((week % m.items.length) + m.items.length) % m.items.length];

export const src = (d: Drawing) => (d.img.startsWith('/') ? BASE + d.img : d.img);

/** Next Monday 00:00 IST, for "next challenge" text. */
export const nextWeekStart = (start: string, week: number) => new Date(Date.parse(`${start}T00:00:00+05:30`) + (week + 1) * WEEK);
