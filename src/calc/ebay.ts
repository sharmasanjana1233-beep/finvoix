// eBay fee calculation — pure function. Rates come from src/fees/ebay.ts.
import { finalize, solvePrice, tiered, pct, type Breakdown, type FeeLine } from './core';
import { EBAY_FEES, type EbayFees, type FvfRule } from '../fees/ebay';

export interface EbayInput {
  price: number; // item price
  shipping?: number; // shipping + handling charged to the buyer
  taxRate?: number; // buyer sales tax, fraction (applied to item + shipping)
  category?: string;
  store?: 'none' | 'starter' | 'basic';
  promotedRate?: number; // Promoted Listings General ad rate, fraction (0 = not promoted)
  international?: boolean; // buyer outside the US, eBay International Shipping NOT used
  itemCost?: number;
  labelCost?: number;
  otherCosts?: number; // packaging, return labels and so on
  topRatedPlus?: boolean; // listing qualifies for the Top Rated Plus discount
}

export function fvf(total: number, rule: FvfRule): { fee: number; rateText: string; waivePerOrder: boolean } {
  if (rule.kind === 'sliced') {
    const rateText = rule.tiers.map((t) => (t.upTo === null ? pct(t.rate) : `${pct(t.rate)} to $${t.upTo.toLocaleString('en-US')}`)).join(', then ');
    return { fee: tiered(total, rule.tiers), rateText, waivePerOrder: false };
  }
  const high = rule.highAtThreshold ? total >= rule.threshold : total > rule.threshold;
  const rate = high ? rule.above : rule.below;
  return { fee: total * rate, rateText: `${pct(rate)} of the total`, waivePerOrder: high && !!rule.waivePerOrderAbove };
}

export function calcEbay(i: EbayInput, fees: EbayFees = EBAY_FEES): Breakdown {
  const shipping = i.shipping ?? 0;
  const revenue = i.price + shipping;
  const tax = revenue * (i.taxRate ?? 0);
  // eBay's fee base: "total amount of the sale" = item + shipping/handling + sales tax.
  const total = revenue + tax;
  const cat = fees.categories.find((c) => c.id === (i.category ?? 'most')) ?? fees.categories[0];
  const store = fees.stores.find((s) => s.id === (i.store ?? 'none')) ?? fees.stores[0];
  const rule = store.table === 'store' ? cat.store : cat.nonStore;
  const f = fvf(total, rule);

  const lines: FeeLine[] = [{
    label: 'Final value fee',
    amount: i.topRatedPlus ? f.fee * (1 - fees.topRatedPlusDiscount) : f.fee,
    note: f.rateText + ' (on item + shipping + tax)' + (i.topRatedPlus ? `, less ${pct(fees.topRatedPlusDiscount)} Top Rated Plus discount` : ''),
  }];
  if (total > 0 && !f.waivePerOrder) {
    lines.push({ label: 'Per-order fee', amount: total <= fees.perOrderFee.threshold ? fees.perOrderFee.atOrBelow : fees.perOrderFee.above });
  }
  if (i.promotedRate && i.promotedRate > 0) {
    lines.push({ label: 'Promoted Listings (General) ad fee', amount: total * i.promotedRate, note: `${pct(i.promotedRate)} of the total sale` });
  }
  if (i.international) {
    lines.push({ label: 'International fee', amount: total * fees.internationalFeeRate, note: pct(fees.internationalFeeRate) });
  }
  return finalize(revenue, tax, lines, { itemCost: i.itemCost, labelCost: i.labelCost, otherCosts: i.otherCosts });
}

/** Lowest sale price that doesn't lose money, keeping every other input the same (null = not reachable). */
export function ebayBreakEven(i: EbayInput): number | null {
  return solvePrice((price) => calcEbay({ ...i, price }), 0, 'profit', ebayBreakpoints(i.shipping ?? 0, i.taxRate ?? 0));
}

/** Highest Promoted Listings ad rate (fraction, rounded down to 0.1%) before this sale loses money. 0 = no room for ads. */
export function ebayMaxAdRate(i: EbayInput): number {
  const total = (i.price + (i.shipping ?? 0)) * (1 + (i.taxRate ?? 0));
  const profit = calcEbay({ ...i, promotedRate: 0 }).profit;
  if (total <= 0 || profit <= 0) return 0;
  return Math.min(1, Math.floor((profit / total) * 1000 + 1e-9) / 1000);
}

/** Item prices where eBay fees jump (for reverse-mode search), given shipping and tax. */
export function ebayBreakpoints(shipping: number, taxRate: number, fees: EbayFees = EBAY_FEES): number[] {
  const totals = new Set<number>([fees.perOrderFee.threshold]);
  for (const c of fees.categories) {
    for (const r of [c.nonStore, c.store]) {
      if (r.kind === 'switch') totals.add(r.threshold);
    }
  }
  const out: number[] = [];
  for (const t of totals) {
    const p = t / (1 + taxRate) - shipping;
    if (p > 0) out.push(Math.floor(p * 100) / 100, Math.ceil(p * 100) / 100 + 0.01);
  }
  return out;
}
