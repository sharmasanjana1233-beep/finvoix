// Tell IndexNow search engines (Bing, Yandex, Seznam, Naver…) about our pages.
// Usage: npm run indexnow            -> submits every URL in the live sitemap
//        npm run indexnow -- /a/ /b/ -> submits only those paths (after changing them)
// The key file public/<KEY>.txt must be live on the site first (it is deployed with the site).
const HOST = 'finvoix.com';
const KEY = '789ed040be702d734ffe9e99b1423467';
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((p) => (p.startsWith('http') ? p : SITE + (p.startsWith('/') ? p : '/' + p)));
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) throw new Error('No URLs to submit');

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) throw new Error('Key file is not live yet; deploy first');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URL(s) -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) {
  console.log(await res.text());
  process.exit(1);
}
