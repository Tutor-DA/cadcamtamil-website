// Data for the mobile app (org.tutorda.cadcamtamil), so it matches the website:
//  stats  – the numbers in the home hero
//  courses – video count per course id, including videos that are in no playlist
//  loose  – per course id, the videos in no playlist (the "More … videos" chapter), oldest first: [id, title, date]
import { courses, totals, videos, looseCourse } from '../../lib/data.mjs';

export function GET() {
  const loose = {};
  for (const [id, courseId] of Object.entries(looseCourse)) {
    const v = videos[id];
    if (v) (loose[courseId] ??= []).push([id, v.title, v.published.slice(0, 10)]);
  }
  const body = {
    builtAt: new Date().toISOString(),
    stats: { videos: totals.videos, playlists: totals.playlists, subscribers: totals.subscribers, years: 15 },
    courses: Object.fromEntries(courses.map((c) => [c.id, { videos: c.videoCount, chapters: c.playlists.length }])),
    loose,
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json' } });
}
