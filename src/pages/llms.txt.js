import { llmsShort } from '../lib/llms.mjs';
export const GET = () => new Response(llmsShort(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
