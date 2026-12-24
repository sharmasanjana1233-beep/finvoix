// "Where your $100 goes" charts: one static SVG image per platform, built from the tested calc functions.
// Served as real image files (/charts/<slug>.svg) so they can appear in Google Images, with alt text on the page.
import type { Breakdown } from '../calc/core';
import { usd } from '../calc/core';
import { calcEbay } from '../calc/ebay';
import { calcEtsy } from '../calc/etsy';
import { calcWhatnot } from '../calc/whatnot';
import { calcVenmo } from '../calc/venmo';
import { calcPoshmark } from '../calc/poshmark';
import { calcMercari } from '../calc/mercari';
import { calcTcgplayer } from '../calc/tcgplayer';
import { calcPaypal } from '../calc/paypal';
import { calcStripe } from '../calc/stripe';
import { calcSquare } from '../calc/square';

export interface ChartSpec {
  slug: string;
  platform: string;
  /** What the $100 example is, e.g. "a $100 eBay sale (most categories, free shipping, no tax)". */
  example: string;
  r: Breakdown;
}

export const CHARTS: ChartSpec[] = [
  { slug: 'ebay', platform: 'eBay', example: 'a $100 eBay sale (most categories, free shipping, no sales tax)', r: calcEbay({ price: 100 }) },
  { slug: 'etsy', platform: 'Etsy', example: 'a $100 Etsy sale (free shipping, no sales tax, no Offsite Ads)', r: calcEtsy({ price: 100 }) },
  { slug: 'whatnot', platform: 'Whatnot', example: 'a $100 Whatnot sale (Standard tier, no shipping or tax)', r: calcWhatnot({ price: 100 }) },
  { slug: 'venmo', platform: 'Venmo', example: 'a $100 Venmo goods and services payment (personal account)', r: calcVenmo({ amount: 100 }) },
  { slug: 'poshmark', platform: 'Poshmark', example: 'a $100 Poshmark sale', r: calcPoshmark({ price: 100 }) },
  { slug: 'mercari', platform: 'Mercari', example: 'a $100 Mercari sale (free shipping)', r: calcMercari({ price: 100 }) },
  { slug: 'tcgplayer', platform: 'TCGplayer', example: 'a $100 TCGplayer card sale (Level 1–4 seller, no shipping or tax)', r: calcTcgplayer({ price: 100 }) },
  { slug: 'paypal', platform: 'PayPal', example: 'a $100 PayPal goods and services payment', r: calcPaypal({ amount: 100, type: 'goodsServices' }) },
  { slug: 'stripe', platform: 'Stripe', example: 'a $100 Stripe online card payment (US card)', r: calcStripe({ amount: 100 }) },
  { slug: 'square', platform: 'Square', example: 'a $100 Square in-person card payment (Free plan)', r: calcSquare({ amount: 100, method: 'inPerson' }) },
];

export const chartFor = (slug: string) => CHARTS.find((c) => c.slug === slug)!;

// --- Marketplace comparison: total fees on the same $50 sale (no shipping charged, no sales tax). ---
export const COMPARE_PRICE = 50;
export const compareRows = () =>
  [
    { name: 'eBay', fee: calcEbay({ price: COMPARE_PRICE }).totalFees },
    { name: 'Etsy', fee: calcEtsy({ price: COMPARE_PRICE }).totalFees },
    { name: 'Poshmark', fee: calcPoshmark({ price: COMPARE_PRICE }).totalFees },
    { name: 'Mercari', fee: calcMercari({ price: COMPARE_PRICE }).totalFees },
    { name: 'Whatnot', fee: calcWhatnot({ price: COMPARE_PRICE, category: 'other' }).totalFees },
  ].sort((a, b) => a.fee - b.fee);
export const COMPARE_W = 560;
export const compareHeight = () => 120 + compareRows().length * 52 + 36;
export function compareAlt(): string {
  return `Bar chart: total seller fees on the same $${COMPARE_PRICE} sale (no shipping charged, no sales tax): ${compareRows().map((r) => `${r.name} ${usd(r.fee)}`).join(', ')}.`;
}
export function compareSvg(): string {
  const rows = compareRows();
  const W = COMPARE_W, X = 28, LABEL_W = 120, BAR_MAX = W - X * 2 - LABEL_W - 80, H = compareHeight();
  const max = Math.max(...rows.map((r) => r.fee));
  const bars = rows
    .map((r, i) => {
      const y = 112 + i * 52;
      const w = Math.max((r.fee / max) * BAR_MAX, 4);
      const color = i === 0 ? '#2E6B3F' : '#A63A2E';
      return `<text x="${X}" y="${y + 24}" font-size="20" fill="#1B2A22">${esc(r.name)}</text>
  <rect x="${X + LABEL_W}" y="${y}" width="${w.toFixed(1)}" height="34" rx="4" fill="${color}"/>
  <text x="${(X + LABEL_W + w + 10).toFixed(1)}" y="${y + 24}" font-size="20" font-weight="700" fill="#1B2A22">${usd(r.fee)}</text>`;
    })
    .join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d" font-family="Segoe UI, Arial, Helvetica, sans-serif">
  <title id="t">Seller fees on a $${COMPARE_PRICE} sale by platform</title>
  <desc id="d">${esc(compareAlt())}</desc>
  <rect width="${W}" height="${H}" rx="12" fill="#FBFAF5"/>
  <text x="${X}" y="44" font-size="26" font-weight="700" fill="#1B2A22">Fees on a $${COMPARE_PRICE} sale</text>
  <text x="${X}" y="74" font-size="16" fill="#5E6B60">Same price, no shipping charged, no sales tax, no ads</text>
  ${bars}
  <text x="${X}" y="${H - 14}" font-size="14" fill="#5E6B60">finvoix.com · rates from each platform’s official fee page</text>
</svg>`;
}

const fees = (c: ChartSpec) => c.r.lines.filter((l) => l.amount > 0);

/** Alt text that states the numbers, so the image is understandable without seeing it. */
export function chartAlt(c: ChartSpec): string {
  const parts = fees(c).map((l) => `${usd(l.amount)} ${l.label.toLowerCase()}`);
  return `Bar chart: of ${c.example}, you keep ${usd(c.r.payout)} and ${c.platform} takes ${usd(c.r.totalFees)} (${parts.join(', ')}).`;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Narrow canvas so the text stays readable when the image is scaled down to a 360px phone screen.
export const CHART_W = 560;
const ROW0 = 180, ROW_H = 34;
export const chartHeight = (c: ChartSpec) => ROW0 + (fees(c).length + 1) * ROW_H + 36;

export function chartSvg(c: ChartSpec): string {
  const W = CHART_W, X = 28, BAR_W = W - 56, BAR_Y = 88, BAR_H = 48;
  const total = c.r.revenue;
  const f = fees(c);
  const feeColors = ['#A63A2E', '#C25A45', '#D98468', '#E8AA92', '#7E2A20'];
  const keepW = (c.r.payout / total) * BAR_W;
  let x = X + keepW;
  const segs = f.map((l, i) => {
    const w = Math.max((l.amount / total) * BAR_W, 2);
    const s = `<rect x="${x.toFixed(1)}" y="${BAR_Y}" width="${w.toFixed(1)}" height="${BAR_H}" fill="${feeColors[i % feeColors.length]}"/>`;
    x += w;
    return s;
  });
  const rows = [
    { color: '#2E6B3F', label: 'You keep', amount: c.r.payout, bold: true },
    ...f.map((l, i) => ({ color: feeColors[i % feeColors.length], label: l.label, amount: l.amount, bold: false })),
  ];
  const H = chartHeight(c);
  const legend = rows
    .map((row, i) => {
      const y = ROW0 + i * ROW_H;
      return `<rect x="${X}" y="${y - 16}" width="18" height="18" rx="3" fill="${row.color}"/>
  <text x="${X + 30}" y="${y}" font-size="20" fill="#1B2A22"${row.bold ? ' font-weight="700"' : ''}>${esc(row.label)}</text>
  <text x="${X + BAR_W}" y="${y}" font-size="20" text-anchor="end" fill="#1B2A22"${row.bold ? ' font-weight="700"' : ''}>${usd(row.amount)}</text>`;
    })
    .join('\n  ');
  const title = `Where your $100 goes on ${c.platform}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d" font-family="Segoe UI, Arial, Helvetica, sans-serif">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(chartAlt(c))}</desc>
  <rect width="${W}" height="${H}" rx="12" fill="#FBFAF5"/>
  <text x="${X}" y="44" font-size="26" font-weight="700" fill="#1B2A22">${esc(title)}</text>
  <text x="${X}" y="72" font-size="16" fill="#5E6B60">${esc(c.example.replace(/^a /, 'On a ').replace(/ \(.*\)$/, ''))}</text>
  <rect x="${X}" y="${BAR_Y}" width="${keepW.toFixed(1)}" height="${BAR_H}" fill="#2E6B3F"/>
  ${segs.join('\n  ')}
  <text x="${X + 14}" y="${BAR_Y + 32}" font-size="21" font-weight="700" fill="#FFFFFF">You keep ${usd(c.r.payout)}</text>
  <line x1="${X}" y1="${ROW0 - 34}" x2="${X + BAR_W}" y2="${ROW0 - 34}" stroke="#D6DCCD"/>
  ${legend}
  <text x="${X}" y="${H - 14}" font-size="14" fill="#5E6B60">finvoix.com · rates from ${esc(c.platform)}’s official fee page</text>
</svg>`;
}
