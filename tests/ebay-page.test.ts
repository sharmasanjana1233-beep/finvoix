// The eBay page tables must match the figures in ebay-page-optimised.md (owner's brief, calculated
// from eBay's official rules: 13.6% to $7,500, 2.35% above, $0.40/$0.30 per order, base incl. tax).
// If any of these fail, the page and the brief disagree: stop and report, don't edit the numbers.
import { describe, it, expect } from 'vitest';
import { commonAmounts, taxTable, categoryTable, storeBreakEven } from '../src/lib/ebay-page';
import { calcEbay } from '../src/calc/ebay';

describe('eBay page — common sale amounts (brief table)', () => {
  const expected: [number, number, number, number][] = [
    [5, 0.98, 4.02, 19.6], [10, 1.66, 8.34, 16.6], [25, 3.8, 21.2, 15.2], [50, 7.2, 42.8, 14.4],
    [100, 14, 86, 14], [250, 34.4, 215.6, 13.8], [500, 68.4, 431.6, 13.7], [1000, 136.4, 863.6, 13.6],
    [1200, 163.6, 1036.4, 13.6], [2500, 340.4, 2159.6, 13.6], [5000, 680.4, 4319.6, 13.6],
    [7500, 1020.4, 6479.6, 13.6], [10000, 1079.15, 8920.85, 10.8],
  ];
  const rows = commonAmounts();
  for (const [price, fees, payout, pct] of expected) {
    it(`$${price}: fees ${fees}, payout ${payout}, ${pct}%`, () => {
      const r = rows.find((x) => x.price === price)!;
      expect([r.fees, r.payout, r.pct]).toEqual([fees, payout, pct]);
    });
  }
});

describe('eBay page — sales tax table ($100)', () => {
  it('0% / 6% / 8% / 10% tax', () => {
    expect(taxTable().map((r) => [r.total, r.fees, r.payout])).toEqual([
      [100, 14, 86], [106, 14.82, 85.18], [108, 15.09, 84.91], [110, 15.36, 84.64],
    ]);
  });
});

describe('eBay page — category table ($100)', () => {
  it('no Store / Basic+ Store fees', () => {
    expect(categoryTable().map((r) => [r.noStore, r.store])).toEqual([
      [14, 13.1], [15.7, 15.7], [13.65, 12.75], [13.65, 9.4], [15.4, 12.9], [7.1, 7.1],
    ]);
  });
});

describe('eBay page — Store break-even ($21.95/month)', () => {
  it('rate savings and monthly sales to break even', () => {
    expect(storeBreakEven().map((r) => [r.points, r.breakEven])).toEqual([
      [0.9, 2439], [0.9, 2439], [4.25, 516], [4.25, 516], [6.25, 351],
    ]);
  });
});

describe('eBay page — Promoted Listings example', () => {
  it('$100 + $10 shipping, 8% tax, 5% ad: 16.16 + 5.94 + 0.40 = 22.50', () => {
    const r = calcEbay({ price: 100, shipping: 10, taxRate: 0.08, promotedRate: 0.05 });
    expect(r.lines.map((l) => l.amount)).toEqual([16.16, 0.4, 5.94]);
    expect(r.totalFees).toBe(22.5);
  });
});
