// Static SVG: total seller fees on the same $50 sale across marketplaces (built from the tested calc functions).
import type { APIRoute } from 'astro';
import { compareSvg } from '../../lib/charts';

export const GET: APIRoute = () => new Response(compareSvg(), { headers: { 'Content-Type': 'image/svg+xml' } });
