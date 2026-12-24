// Max buy price — pure function built on the verified platform calculators. No fee data of its own.
import type { Breakdown } from './core';
import { calcEbay } from './ebay';
import { calcEtsy } from './etsy';
import { calcWhatnot } from './whatnot';
import { calcPoshmark } from './poshmark';
import { calcMercari } from './mercari';
import { calcTcgplayer } from './tcgplayer';

export const PLATFORMS = {
  ebay: 'eBay (most categories, no Store)',
  etsy: 'Etsy (no Offsite Ads)',
  whatnot: 'Whatnot (Other, Standard tier)',
  poshmark: 'Poshmark',
  mercari: 'Mercari',
  tcgplayer: 'TCGplayer (Level 1–4)',
} as const;
export type Platform = keyof typeof PLATFORMS;

/** Sale with item cost 0, so the payout is what is left to cover cost, label and profit. */
export function platformSale(platform: Platform, price: number, shipping = 0, taxRate = 0, costs: { itemCost?: number; labelCost?: number } = {}): Breakdown {
  const c = costs;
  switch (platform) {
    case 'ebay': return calcEbay({ price, shipping, taxRate, ...c });
    case 'etsy': return calcEtsy({ price, shipping, taxRate, ...c });
    case 'whatnot': return calcWhatnot({ price, shipping, taxRate, category: 'other', ...c });
    case 'poshmark': return calcPoshmark({ price, ...c }); // buyer pays shipping separately
    case 'mercari': return calcMercari({ price, buyerShipping: shipping, ...c });
    case 'tcgplayer': return calcTcgplayer({ price, shipping, taxRate, ...c });
  }
}

export interface MaxBuyInput {
  platform: Platform;
  price: number;
  shipping?: number;
  taxRate?: number;
  labelCost?: number;
  otherCosts?: number;
  targetProfit?: number; // dollars
  targetRoi?: number; // fraction, profit / item cost
}

export interface MaxBuyResult {
  sale: Breakdown;
  maxBuy: number; // 0 when the target can't be reached
  reachable: boolean;
}

const floorCents = (x: number) => Math.floor(x * 100 + 1e-6) / 100;

export function maxBuyPrice(i: MaxBuyInput): MaxBuyResult {
  const sale = platformSale(i.platform, i.price, i.shipping ?? 0, i.taxRate ?? 0);
  const available = sale.payout - (i.labelCost ?? 0) - (i.otherCosts ?? 0);
  const limits: number[] = [];
  if (i.targetProfit !== undefined) limits.push(available - i.targetProfit);
  if (i.targetRoi !== undefined) limits.push(available / (1 + i.targetRoi));
  if (!limits.length) limits.push(available);
  const raw = Math.min(...limits);
  return { sale, maxBuy: raw > 0 ? floorCents(raw) : 0, reachable: raw > 0 };
}
