import { describe, expect, it } from 'vitest';
import { calcEbay, ebayBreakEven, ebayMaxAdRate } from '../src/calc/ebay';
import { adRateTable, cardTable } from '../src/lib/ebay-page';

// Expected values worked out by hand from eBay's published rules.
describe('Top Rated Plus discount: 10% off the final value fee, never the per-order fee', () => {
  it.each([
    [100, 12.24, 12.64], // 13.60 - 1.36; + 0.40
    [50, 6.12, 6.52], // 6.80 - 0.68; + 0.40
    [10, 1.22, 1.52], // 1.36 - 0.136 = 1.224; + 0.30
    [10000, 970.88, 971.28], // (1,020.00 + 58.75) x 0.9 = 970.875; + 0.40
  ])('$%d sale', (price, fvf, total) => {
    const r = calcEbay({ price, topRatedPlus: true });
    expect(r.lines[0].amount).toBe(fvf);
    expect(r.totalFees).toBe(total);
  });
  it('counts shipping and tax in the discounted fee', () => {
    // (90 + 10) x 1.08 = 108; 108 x 13.6% x 0.9 = 13.2192
    expect(calcEbay({ price: 90, shipping: 10, taxRate: 0.08, topRatedPlus: true }).lines[0].amount).toBe(13.22);
  });
  it('does not discount ads', () => {
    const r = calcEbay({ price: 100, promotedRate: 0.05, topRatedPlus: true });
    expect(r.lines.map((l) => l.amount)).toEqual([12.24, 0.4, 5]);
  });
  it('changes nothing when off', () => {
    expect(calcEbay({ price: 100, topRatedPlus: false })).toEqual(calcEbay({ price: 100 }));
  });
});

describe('other costs', () => {
  it('lower profit, not payout or fees', () => {
    const r = calcEbay({ price: 100, itemCost: 40, labelCost: 8, otherCosts: 2 });
    expect([r.totalFees, r.payout, r.profit]).toEqual([14, 86, 36]);
  });
});

describe('break-even price', () => {
  it('is the lowest price with no loss: $26 of costs', () => {
    // Fees are rounded to the cent: 30.55 x 13.6% = 4.1548 -> 4.15; + 0.40 = 4.55; 30.55 - 4.55 = 26.00 exactly.
    // At 30.54: 4.15 + 0.40 = 4.55 -> 25.99, a 1 cent loss.
    expect(ebayBreakEven({ price: 0, itemCost: 20, labelCost: 6 })).toBe(30.55);
  });
  it('one cent less loses money', () => {
    const i = { price: 0, itemCost: 20, labelCost: 6 };
    const p = ebayBreakEven(i)!;
    expect(calcEbay({ ...i, price: p }).profit).toBeGreaterThanOrEqual(0);
    expect(calcEbay({ ...i, price: Math.round((p - 0.01) * 100) / 100 }).profit).toBeLessThan(0);
  });
  it('counts shipping the buyer pays', () => {
    // Same total as above ($30.55), $6 of it is shipping: 30.55 - 6 = 24.55
    expect(ebayBreakEven({ price: 0, shipping: 6, itemCost: 20, labelCost: 6 })).toBe(24.55);
  });
  it('uses the $0.30 per-order fee on small orders', () => {
    // 0.864p - 0.30 = 5 -> 6.134..., so $6.13 or $6.14 after cent rounding; check the property
    const p = ebayBreakEven({ price: 0, itemCost: 5 })!;
    expect(p).toBeGreaterThanOrEqual(6.13);
    expect(p).toBeLessThanOrEqual(6.14);
    expect(calcEbay({ price: p, itemCost: 5 }).profit).toBeGreaterThanOrEqual(0);
  });
  it('sneakers: finds the lower price when the rate drops at $150', () => {
    const i = { price: 0, category: 'sneakers', itemCost: 135 };
    // at $150: 8% = 12.00, no per-order fee -> payout 138 >= 135. Below $150: 0.864p - 0.40 >= 135 needs $156.72.
    expect(ebayBreakEven(i)).toBe(150);
  });
});

describe('highest ad rate before a loss', () => {
  it('$50 sale, $26 of costs: profit $16.80 -> 33.6%', () => {
    // fees 6.80 + 0.40 = 7.20; 50 - 7.20 - 26 = 16.80; 16.80 / 50
    expect(ebayMaxAdRate({ price: 50, itemCost: 20, labelCost: 6 })).toBe(0.336);
  });
  it('ignores the ad rate already entered', () => {
    expect(ebayMaxAdRate({ price: 50, itemCost: 20, labelCost: 6, promotedRate: 0.1 })).toBe(0.336);
  });
  it('is lower with sales tax, because ads are charged on the total', () => {
    // total 55; fees 7.48 + 0.40 = 7.88; profit 16.12; 16.12 / 55 = 29.3%
    expect(ebayMaxAdRate({ price: 50, itemCost: 20, labelCost: 6, taxRate: 0.1 })).toBe(0.293);
  });
  it('is 0 when the sale already loses money or is empty', () => {
    expect(ebayMaxAdRate({ price: 20, itemCost: 30 })).toBe(0);
    expect(ebayMaxAdRate({ price: 0 })).toBe(0);
  });
});

describe('page tables', () => {
  it('trading cards: $1, $100 and $1,000', () => {
    const t = Object.fromEntries(cardTable().map((r) => [r.price, r]));
    expect([t[1].noStore, t[1].store]).toEqual([0.43, 0.42]); // 0.13 + 0.30; 0.12 + 0.30
    expect([t[100].noStore, t[100].payout, t[100].store]).toEqual([13.65, 86.35, 12.75]);
    expect([t[1000].noStore, t[1000].store]).toEqual([132.9, 123.9]);
  });
  it('ad rates on a $50 sale', () => {
    expect(adRateTable().map((r) => r.profit)).toEqual([16.8, 15.8, 14.3, 11.8, 9.3, 6.8, 4.3]);
  });
});
