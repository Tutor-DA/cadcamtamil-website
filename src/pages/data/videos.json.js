// Compact list of every video for the search page: [id, title, date, lang, courseId, courseName]
import { videos, videoHome } from '../../lib/data.mjs';

export function GET() {
  const rows = Object.values(videos)
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((v) => {
      const h = videoHome(v.id);
      return [v.id, v.title, v.published.slice(0, 10), v.lang, h?.course.id ?? '', h?.course.name ?? ''];
    });
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
