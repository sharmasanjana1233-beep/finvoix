// Registry of calculators and guides. Drives the home page, navigation, related links and footer.
// status: 'live' = page exists; 'not-verified' = official fees could not be verified, no page built.

export type Status = 'live' | 'not-verified' | 'planned';

export interface Entry {
  slug: string; // URL path without slashes
  name: string;
  blurb: string;
  kind: 'calculator' | 'guide';
  status: Status;
}

export const ENTRIES: Entry[] = [
  { slug: 'ebay-fee-calculator', name: 'eBay Fee Calculator', blurb: 'Final value fee, per-order fee, promoted listings and profit.', kind: 'calculator', status: 'live' },
  { slug: 'etsy-fee-calculator', name: 'Etsy Fee Calculator', blurb: 'Listing, transaction, processing and Offsite Ads fees.', kind: 'calculator', status: 'live' },
  { slug: 'whatnot-fee-calculator', name: 'Whatnot Fee Calculator', blurb: 'Commission and payment processing on live-stream sales.', kind: 'calculator', status: 'live' },
  { slug: 'venmo-fee-calculator', name: 'Venmo Fee Calculator', blurb: 'Goods & services, business profile and instant transfer fees.', kind: 'calculator', status: 'live' },
  { slug: 'poshmark-fee-calculator', name: 'Poshmark Fee Calculator', blurb: 'Your earnings after the Poshmark commission.', kind: 'calculator', status: 'live' },
  { slug: 'cash-app-fee-calculator', name: 'Cash App Fee Calculator', blurb: 'Business account and instant deposit fees.', kind: 'calculator', status: 'not-verified' },
  { slug: 'mercari-fee-calculator', name: 'Mercari Fee Calculator', blurb: 'The 10% selling fee, Instant Pay and your profit.', kind: 'calculator', status: 'live' },
  { slug: 'grailed-fee-calculator', name: 'Grailed Fee Calculator', blurb: 'Commission and processing fees on Grailed sales.', kind: 'calculator', status: 'not-verified' },
  { slug: 'tcgplayer-fee-calculator', name: 'TCGplayer Fee Calculator', blurb: 'Marketplace commission and processing on card sales.', kind: 'calculator', status: 'live' },
  { slug: 'depop-fee-calculator', name: 'Depop Fee Calculator', blurb: 'Selling, processing and boosting fees on Depop.', kind: 'calculator', status: 'not-verified' },
  { slug: 'stripe-fee-calculator', name: 'Stripe Fee Calculator', blurb: 'Card, international and currency conversion fees.', kind: 'calculator', status: 'live' },
  { slug: 'max-buy-price-calculator', name: 'Max Buy Price Calculator', blurb: 'The most you can pay for an item and still hit your profit.', kind: 'calculator', status: 'live' },
  { slug: 'paypal-fee-calculator', name: 'PayPal Fee Calculator', blurb: 'US PayPal checkout, invoicing and goods & services fees.', kind: 'calculator', status: 'live' },
  { slug: 'square-fee-calculator', name: 'Square Fee Calculator', blurb: 'In-person, online and invoice processing fees.', kind: 'calculator', status: 'live' },
  { slug: 'guides/ebay-fees', name: 'eBay Fees Explained', blurb: 'Every eBay selling fee, rates by category and how to lower them.', kind: 'guide', status: 'live' },
  { slug: 'guides/paypal-fees', name: 'PayPal Fees Explained', blurb: 'Goods and services, Checkout, invoice and transfer fees, with examples.', kind: 'guide', status: 'live' },
  { slug: 'guides/stripe-fees', name: 'Stripe Fees Explained', blurb: 'Per-transaction, ACH, payout and refund fees, and Stripe vs PayPal and Square.', kind: 'guide', status: 'live' },
  { slug: 'guides/ebay-final-value-fee', name: 'eBay Final Value Fee', blurb: 'What it is, the formula and the Top Rated Plus discount.', kind: 'guide', status: 'live' },
  { slug: 'guides/ebay-1099-k', name: 'eBay 1099-K Guide', blurb: 'When eBay sends a 1099-K and what to do with it.', kind: 'guide', status: 'live' },
  { slug: 'guides/ebay-fees-by-price', name: 'eBay Fees on a $5–$1,000 Sale', blurb: 'Fee tables for common eBay sale prices.', kind: 'guide', status: 'live' },
  { slug: 'guides/platform-fee-comparison', name: 'Selling Fee Comparison', blurb: 'The same sale on eBay, Etsy, Poshmark, Mercari and Whatnot.', kind: 'guide', status: 'live' },
  { slug: 'guides/are-selling-fees-tax-deductible', name: 'Are Selling Fees Tax Deductible?', blurb: 'What IRS guidance says about fees as expenses.', kind: 'guide', status: 'live' },
];

export const live = (kind?: Entry['kind']) =>
  ENTRIES.filter((e) => e.status === 'live' && (!kind || e.kind === kind));

export const href = (slug: string) => `/${slug}/`;

/** Related live entries for a page, in the given order, capped at 5. */
export function related(slugs: string[]): Entry[] {
  return slugs
    .map((s) => ENTRIES.find((e) => e.slug === s))
    .filter((e): e is Entry => !!e && e.status === 'live')
    .slice(0, 5);
}
