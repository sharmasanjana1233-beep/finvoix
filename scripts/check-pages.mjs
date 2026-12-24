// Phase-4 SEO/structure checks on the built site (run after `npm run build`).
// Checks every dist/**/index.html: exactly one <h1>, <title> < 60 chars, meta description < 155,
// canonical, parseable JSON-LD, viewport meta, 3–5 related links on calculator/guide pages,
// and that every internal link points to a page that exists.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) files.push(p);
  }
})(DIST);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pathOf = (f) => '/' + relative(DIST, f).split(sep).join('/').replace(/index\.html$/, '');
let failures = 0;
const rows = [];

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const path = pathOf(f);
  if (path === '/404.html') continue;
  if (/^\/google[0-9a-f]+\.html$/.test(path)) continue; // Search Console verification file, not a page
  const errs = [];
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errs.push(`h1 count ${h1}`);
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  if (!title) errs.push('no title');
  else if ([...title].length >= 60) errs.push(`title ${[...title].length} chars`);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!desc) errs.push('no meta description');
  else if ([...desc].length >= 155) errs.push(`meta ${[...desc].length} chars`);
  if (!/<link rel="canonical" href="[^"]+"/.test(html)) errs.push('no canonical');
  if (!/<meta name="viewport"/.test(html)) errs.push('no viewport');
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) errs.push('no JSON-LD');
  const types = [];
  for (const m of ld) {
    try { types.push(JSON.parse(m[1])['@type']); } catch { errs.push('invalid JSON-LD'); }
  }
  const isTool = /-calculator\/$/.test(path) || path.startsWith('/guides/');
  if (/-calculator\/$/.test(path) && !types.includes('WebApplication')) errs.push('no WebApplication LD');
  if (isTool && !types.includes('BreadcrumbList')) errs.push('no BreadcrumbList LD');
  if (isTool) {
    const sec = html.match(/<section aria-labelledby="related">([\s\S]*?)<\/section>/);
    const n = sec ? (sec[1].match(/<a href="\//g) || []).length : 0;
    if (n < 3 || n > 5) errs.push(`related links ${n}`);
  }
  for (const m of html.matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)) {
    const href = m[1];
    if (href.startsWith('//') || /\.(svg|xml|txt|css|js)$/.test(href)) continue;
    const target = join(DIST, href, href.endsWith('/') ? 'index.html' : '');
    if (!existsSync(target)) errs.push(`broken link ${href}`);
  }
  if (errs.length) failures++;
  rows.push(`${errs.length ? 'FAIL' : 'ok  '} ${path.padEnd(48)} title ${String([...title].length).padStart(2)} meta ${String([...desc].length).padStart(3)} ${errs.join('; ')}`);
}
console.log(rows.join('\n'));
console.log(`\n${files.length - 1} pages checked, ${failures} with problems.`);
process.exit(failures ? 1 : 0);
