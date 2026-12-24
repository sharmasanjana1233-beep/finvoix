// eBay US seller fees — DATA ONLY. Source and every rule: docs/fee-sources.md
import type { Tier } from '../calc/core';

export const checkedOn = '2026-12-06'; // re-checked against id=4822 and id=4809; all modelled rates unchanged
export const sourceUrl = 'https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822';
export const storeSourceUrl = 'https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees?id=4809';
export const promotedSourceUrl = 'https://www.ebay.com/help/selling/listings/listing-tips/promoted-listings?id=4164';

/**
 * sliced: rate applied per slice ("up to $X ... on the portion over").
 * switch: ONE rate on the whole amount, chosen by a threshold ("if total is $X or less / if over $X").
 *   highAtThreshold: true when the threshold amount itself takes the high-side rate ("$150 or more").
 */
export type FvfRule =
  | { kind: 'sliced'; tiers: Tier[] }
  | { kind: 'switch'; threshold: number; below: number; above: number; highAtThreshold: boolean; waivePerOrderAbove?: boolean };

export interface EbayCategory {
  id: string;
  label: string;
  nonStore: FvfRule; // also Starter Store
  store: FvfRule; // Basic, Premium, Anchor, Enterprise
  /** false when the official wording leaves the rule's interpretation unconfirmed */
  verified: boolean;
}

const sliced = (...tiers: [number | null, number][]): FvfRule => ({
  kind: 'sliced',
  tiers: tiers.map(([upTo, rate]) => ({ upTo, rate })),
});

export const categories: EbayCategory[] = [
  { id: 'most', label: 'Most categories', nonStore: sliced([7500, 0.136], [null, 0.0235]), store: sliced([2500, 0.127], [null, 0.0235]), verified: true },
  { id: 'books', label: 'Books, Movies & TV, Music (not vinyl)', nonStore: sliced([7500, 0.153], [null, 0.0235]), store: sliced([2500, 0.153], [null, 0.0235]), verified: true },
  { id: 'cards', label: 'Trading cards, CCGs, comic books', nonStore: sliced([7500, 0.1325], [null, 0.0235]), store: sliced([2500, 0.1235], [null, 0.0235]), verified: true },
  { id: 'coins', label: 'Coins & Paper Money (not bullion)', nonStore: sliced([7500, 0.1325], [null, 0.0235]), store: sliced([4000, 0.09], [null, 0.0235]), verified: true },
  { id: 'electronics', label: 'Cameras, cell phones, consumer electronics, video game hardware (not accessories or games)', nonStore: sliced([7500, 0.136], [null, 0.0235]), store: sliced([2500, 0.0935], [null, 0.0235]), verified: true },
  { id: 'computers', label: 'Desktops, laptops, tablets, CPUs, RAM, motherboards, hard drives, monitors, printers, game consoles', nonStore: sliced([7500, 0.136], [null, 0.0235]), store: sliced([2500, 0.0735], [null, 0.0235]), verified: true },
  { id: 'guitars', label: 'Guitars & Basses', nonStore: sliced([7500, 0.067], [null, 0.0235]), store: sliced([2500, 0.067], [null, 0.0235]), verified: true },
  { id: 'watches', label: 'Watches, Parts & Accessories', nonStore: sliced([1000, 0.15], [7500, 0.065], [null, 0.03]), store: sliced([1000, 0.125], [5000, 0.04], [null, 0.03]), verified: true },
  { id: 'heavy', label: 'Heavy equipment, printing presses, food trucks', nonStore: sliced([15000, 0.03], [null, 0.005]), store: sliced([15000, 0.025], [null, 0.005]), verified: true },
  { id: 'nft', label: 'NFT categories', nonStore: sliced([null, 0.05]), store: sliced([null, 0.05]), verified: true },
  { id: 'bags', label: "Women's Bags & Handbags", nonStore: { kind: 'switch', threshold: 2000, below: 0.15, above: 0.09, highAtThreshold: false }, store: { kind: 'switch', threshold: 2000, below: 0.13, above: 0.07, highAtThreshold: false }, verified: true },
  { id: 'jewelry', label: 'Jewelry (not watches)', nonStore: { kind: 'switch', threshold: 5000, below: 0.15, above: 0.09, highAtThreshold: false }, store: { kind: 'switch', threshold: 5000, below: 0.13, above: 0.07, highAtThreshold: false }, verified: true },
  { id: 'sneakers', label: "Men's & Women's athletic shoes", nonStore: { kind: 'switch', threshold: 150, below: 0.136, above: 0.08, highAtThreshold: true, waivePerOrderAbove: true }, store: { kind: 'switch', threshold: 150, below: 0.127, above: 0.07, highAtThreshold: true, waivePerOrderAbove: true }, verified: true },
];

export const perOrderFee = { threshold: 10, atOrBelow: 0.3, above: 0.4 };

/** Store subscription fee per month (storeSourceUrl, checked 2026-12-08). Both options are charged monthly. */
export const storeSubscription = { basic: { monthlyRenewal: 27.95, yearlyRenewal: 21.95 } };
export const internationalFeeRate = 0.0165;
/** Top Rated Plus: 10% off the final value fee, not the per-order fee (seller standards policy, read 2026-12-15). */
export const topRatedPlusDiscount = 0.1;
export const promotedRateRange = { min: 0.02, max: 1 };

export const stores = [
  { id: 'none', label: 'No eBay Store', table: 'nonStore' },
  { id: 'starter', label: 'Starter Store', table: 'nonStore' },
  { id: 'basic', label: 'Basic, Premium, Anchor or Enterprise Store', table: 'store' },
] as const;

export const EBAY_FEES = { checkedOn, sourceUrl, categories, perOrderFee, internationalFeeRate, topRatedPlusDiscount, stores };
export type EbayFees = typeof EBAY_FEES;
