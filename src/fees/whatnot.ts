// Whatnot US seller fees — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-07'; // re-checked: seller fees (Nov 26 2026), high-value (Dec 3 2026), Coins & Money (Oct 22 2026); unchanged
export const sourceUrl = 'https://help.whatnot.com/hc/en-us/articles/4847069165965-Whatnot-seller-fees';
export const highValueSourceUrl = 'https://help.whatnot.com/hc/en-us/articles/27912945518733';

/** Sales tiers by total sales in the previous 28-day period. */
export const tiers = [
  { id: 'standard', label: 'Standard ($0–$14,999)' },
  { id: 't1', label: 'Tier 1 ($15,000–$34,999)' },
  { id: 't2', label: 'Tier 2 ($35,000–$49,999)' },
  { id: 't3', label: 'Tier 3 ($50,000–$99,999)' },
  { id: 't4', label: 'Tier 4 ($100,000–$249,999)' },
  { id: 't5', label: 'Tier 5 ($250,000–$499,999)' },
  { id: 't6', label: 'Tier 6 ($500,000+)' },
] as const;

/** US commission rates by category row, in tier order (standard, t1..t6). */
export const commission: Record<string, { label: string; rates: number[] }> = {
  sports: { label: 'Sports', rates: [0.08, 0.0775, 0.075, 0.0725, 0.07, 0.0675, 0.065] },
  tcg: { label: 'TCG', rates: [0.08, 0.0775, 0.075, 0.0725, 0.07, 0.0675, 0.065] },
  fashion: { label: 'Fashion', rates: [0.08, 0.07, 0.065, 0.055, 0.05, 0.045, 0.045] },
  collectibles: { label: 'Other Collectibles', rates: [0.08, 0.0725, 0.065, 0.06, 0.05, 0.05, 0.05] },
  coins: { label: 'Coins & Money (coins, bullion, paper money)', rates: [0.04, 0.039, 0.038, 0.037, 0.036, 0.0355, 0.035] },
  other: { label: 'Other', rates: [0.08, 0.07, 0.065, 0.055, 0.04, 0.04, 0.04] },
};

export const WHATNOT_FEES = {
  checkedOn,
  sourceUrl,
  tiers,
  commission, // base: item sale price only (no shipping, no tax)
  processing: { rate: 0.029, fixed: 0.3 }, // base: item + buyer-paid shipping + tax
  highValue: { threshold: 1500 }, // limited-time promo: 0% commission on the portion over $1,500 (eligible categories)
};
export type WhatnotFees = typeof WHATNOT_FEES;
