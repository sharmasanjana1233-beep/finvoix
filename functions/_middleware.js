// Cloudflare Pages middleware: runs ONLY on the routes listed in public/_routes.json
// ("/", "/products/*", "/hiroshi.php"); everything else is served as static files.
// Old spam left by the domain's previous use (never part of this site), still linked from spam
// sites: /products/<id>, /hiroshi.php?…, /?shop/items/<id>/. Answer 410 Gone so Google drops
// them for good. Normal requests to "/" (including ?utm_… or ?gclid=…) get the static home page.
const gone = () =>
  new Response('410 Gone: this page does not exist on Finvoix.', {
    status: 410,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex' },
  });

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname.toLowerCase();
  if (path.startsWith('/products/') || path === '/products' || path === '/hiroshi.php') return gone();
  if (path === '/' && /^shop(\/|%2F)/i.test(url.search.slice(1))) return gone();
  return context.next();
}
