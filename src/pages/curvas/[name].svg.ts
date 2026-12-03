import type { APIRoute } from 'astro';
import { curvasSvg, presets } from '../../lib/curvas';

export function getStaticPaths() {
  return Object.keys(presets).map((name) => ({ params: { name } }));
}

export const GET: APIRoute = ({ params }) =>
  new Response(curvasSvg(params.name as string), { headers: { 'Content-Type': 'image/svg+xml' } });
