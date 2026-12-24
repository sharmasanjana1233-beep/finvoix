// Generates public/og-default.png (1200x630), the default social/AI preview image.
// Run once after changing the design: node scripts/make-og-image.mjs
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F3EA"/>
  <rect x="0" y="590" width="1200" height="40" fill="#2E6B3F"/>
  <g transform="translate(90 90) scale(4.5)">
    <rect width="32" height="32" rx="7" fill="#2E6B3F"/>
    <path d="M9 6h14v20l-2.33-1.5-2.33 1.5-2.34-1.5-2.33 1.5-2.34-1.5L9 26z" fill="none" stroke="#FBFAF5" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12.5 11.5h7M12.5 15.5h7M12.5 19.5h4.5" stroke="#FBFAF5" stroke-width="2" stroke-linecap="round"/>
  </g>
  <text x="260" y="185" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="700" fill="#1B2A22">Finvoix</text>
  <text x="90" y="340" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#1B2A22">Free fee &amp; profit calculators</text>
  <text x="90" y="415" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#1B2A22">for US online sellers</text>
  <text x="90" y="500" font-family="Segoe UI, Arial, sans-serif" font-size="32" fill="#5E6B60">eBay · Etsy · PayPal · Venmo · Whatnot · Poshmark · Mercari · Stripe · Square</text>
  <text x="90" y="550" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#2E6B3F">Rates checked against each platform’s official fee page</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-default.png');
console.log('wrote public/og-default.png');
