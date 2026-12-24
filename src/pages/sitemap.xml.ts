// Single sitemap at /sitemap.xml (the URL submitted to Google Search Console).
// Built from the page files themselves, so every new page is included automatically.
// The 404 page and non-HTML endpoints (robots.txt, this file) are left out.
import type { APIRoute } from 'astro';
import { SITE_URL } from '../site.config';

const pages = import.meta.glob('./**/*.astro');

export function sitemapPaths(): string[] {
  return Object.keys(pages)
    .map((f) => f.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((p) => p !== '404' && !p.includes('['))
    .map((p) => (p === 'index' ? '/' : `/${p.replace(/\/index$/, '')}/`))
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
}

export const GET: APIRoute = () => {
  const urls = sitemapPaths()
    .map((p) => `  <url><loc>${new URL(p, SITE_URL).toString()}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
