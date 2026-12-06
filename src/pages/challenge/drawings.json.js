// Weekly CAD Challenge list, read by the popup and /challenge/ page. See src/lib/challenge.mjs.
import { drawings, CHALLENGE_START } from '../../lib/challenge.mjs';

export function GET() {
  return new Response(JSON.stringify({ start: CHALLENGE_START, items: drawings }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
