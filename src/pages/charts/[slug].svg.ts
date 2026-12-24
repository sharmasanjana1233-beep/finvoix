// Static SVG chart images: /charts/<platform>.svg (built at build time from the tested calc functions).
import type { APIRoute, GetStaticPaths } from 'astro';
import { CHARTS, chartFor, chartSvg } from '../../lib/charts';

export const getStaticPaths: GetStaticPaths = () => CHARTS.map((c) => ({ params: { slug: c.slug } }));

export const GET: APIRoute = ({ params }) =>
  new Response(chartSvg(chartFor(params.slug as string)), { headers: { 'Content-Type': 'image/svg+xml' } });
