// Table data for the eBay calculator page. Every number comes from the tested calcEbay()
// and the rate data in src/fees/ebay.ts — nothing is hard-coded here.
import { calcEbay } from '../calc/ebay';
import { categories, storeSubscription } from '../fees/ebay';

export const COMMON_PRICES = [5, 10, 25, 50, 100, 250, 500, 1000, 1200, 2500, 5000, 7500, 10000];
export function commonAmounts(prices = COMMON_PRICES) {
  return prices.map((price) => {
    const r = calcEbay({ price });
    return { price, fees: r.totalFees, payout: r.payout, pct: Math.round((r.totalFees / price) * 1000) / 10 };
  });
}

/** Page table: the brief's prices plus amounts people ask Google about ($400, $2,000, $3,000). */
export const PAGE_PRICES = [...COMMON_PRICES, 400, 2000, 3000].sort((a, b) => a - b);

export function cardTable(prices = [1, 5, 10, 20, 50, 100, 500, 1000]) {
  return prices.map((price) => {
    const a = calcEbay({ price, category: 'cards' });
    const s = calcEbay({ price, category: 'cards', store: 'basic' });
    return { price, noStore: a.totalFees, payout: a.payout, store: s.totalFees };
  });
}

/** Same $50 sale at different Promoted Listings ad rates: item cost $20, label $6, free shipping, no tax. */
export const AD_EXAMPLE = { price: 50, itemCost: 20, labelCost: 6 };
export function adRateTable(rates = [0, 0.02, 0.05, 0.1, 0.15, 0.2, 0.25]) {
  return rates.map((rate) => {
    const r = calcEbay({ ...AD_EXAMPLE, promotedRate: rate });
    return { rate, fees: r.totalFees, profit: r.profit };
  });
}

export const TAX_RATES = [0, 0.06, 0.08, 0.1];
export function taxTable(price = 100) {
  return TAX_RATES.map((t) => {
    const r = calcEbay({ price, taxRate: t });
    return { tax: t, total: r.buyerTotal, fees: r.totalFees, payout: r.payout };
  });
}

export const CATEGORY_ROWS: [string, string][] = [
  ['most', 'Most categories'],
  ['books', 'Books, movies, music'],
  ['cards', 'Trading cards, CCG, comic books'],
  ['coins', 'Coins & paper money (not bullion)'],
  ['watches', 'Watches, parts & accessories'],
  ['guitars', 'Guitars & basses'],
];
export function categoryTable(price = 100) {
  return CATEGORY_ROWS.map(([id, label]) => ({
    id,
    label,
    noStore: calcEbay({ price, category: id }).totalFees,
    store: calcEbay({ price, category: id, store: 'basic' }).totalFees,
  }));
}

const firstRate = (id: string, table: 'nonStore' | 'store') => {
  const rule = categories.find((c) => c.id === id)![table];
  return rule.kind === 'sliced' ? rule.tiers[0].rate : rule.below;
};
export const BREAK_EVEN_ROWS: [string, string][] = [
  ['most', 'Most categories'],
  ['cards', 'Trading cards'],
  ['coins', 'Coins & paper money'],
  ['electronics', 'Most consumer electronics'],
  ['computers', 'Laptops, tablets, game consoles'],
];
/** Monthly sales (items under $2,500) at which the lower Store rate saves the Basic Store fee (yearly plan). */
export function storeBreakEven(monthlyFee = storeSubscription.basic.yearlyRenewal) {
  return BREAK_EVEN_ROWS.map(([id, label]) => {
    const from = firstRate(id, 'nonStore');
    const to = firstRate(id, 'store');
    const saving = from - to;
    return { id, label, from, to, points: Math.round(saving * 10000) / 100, breakEven: Math.round(monthlyFee / saving) };
  });
}
