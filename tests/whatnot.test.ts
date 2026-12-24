// Expected values hand-computed from Whatnot's official US rules (docs/fee-sources.md):
// commission = category/tier rate x item price only; processing = 2.9% x (item + shipping + tax) + $0.30.
import { describe, it, expect } from 'vitest';
import { calcWhatnot } from '../src/calc/whatnot';
import { solvePrice } from '../src/calc/core';

const line = (r: ReturnType<typeof calcWhatnot>, l: string) => r.lines.find((x) => x.label === l)?.amount;

describe('Whatnot — standard tier, small and typical', () => {
  it('$4 sports: 0.32 + 0.42 = 0.74', () => expect(calcWhatnot({ price: 4, category: 'sports' }).totalFees).toBe(0.74));
  it('$10 sports: 0.80 + 0.59 = 1.39, payout 8.61', () => {
    const r = calcWhatnot({ price: 10, category: 'sports' });
    expect(r.totalFees).toBe(1.39);
    expect(r.payout).toBe(8.61);
  });
  it('$25 + $5 shipping: commission 2.00 on item only, processing 1.17, total 3.17', () => {
    const r = calcWhatnot({ price: 25, shipping: 5, category: 'tcg' });
    expect(line(r, 'Commission')).toBe(2);
    expect(r.totalFees).toBe(3.17);
    expect(r.payout).toBe(26.83);
  });
  it('$50 with 8% tax: 4.00 + 1.87 = 5.87, payout 44.13', () => {
    const r = calcWhatnot({ price: 50, taxRate: 0.08, category: 'sports' });
    expect(r.totalFees).toBe(5.87);
    expect(r.payout).toBe(44.13);
  });
  it('$100 coins 4%: 4.00 + 3.20 = 7.20', () => expect(calcWhatnot({ price: 100, category: 'coins' }).totalFees).toBe(7.2));
  it('$10,000 sports, no promo: 800 + 290.30 = 1090.30', () => expect(calcWhatnot({ price: 10000, category: 'sports' }).totalFees).toBe(1090.3));
  it('$30 free shipping, cost 10: fees 3.57, profit 16.43', () => {
    const r = calcWhatnot({ price: 30, category: 'other', itemCost: 10 });
    expect(r.totalFees).toBe(3.57);
    expect(r.profit).toBe(16.43);
  });
});

describe('Whatnot — tiers and categories', () => {
  it('Fashion Tier 3 (5.5%) $100: 5.50 + 3.20 = 8.70', () => expect(calcWhatnot({ price: 100, category: 'fashion', tier: 't3' }).totalFees).toBe(8.7));
  it('Other Tier 6 (4%) $100: 4.00 + 3.20 = 7.20', () => expect(calcWhatnot({ price: 100, category: 'other', tier: 't6' }).totalFees).toBe(7.2));
  it('Sports Tier 6 (6.5%) $200: 13.00 + 6.10 = 19.10', () => expect(calcWhatnot({ price: 200, category: 'sports', tier: 't6' }).totalFees).toBe(19.1));
  it('TCG Tier 1 (7.75%) $100: 7.75 + 3.20 = 10.95', () => expect(calcWhatnot({ price: 100, category: 'tcg', tier: 't1' }).totalFees).toBe(10.95));
  it('Other Collectibles Tier 2 (6.5%) $40: 2.60 + 1.46 = 4.06', () => expect(calcWhatnot({ price: 40, category: 'collectibles', tier: 't2' }).totalFees).toBe(4.06));
  it('Coins Tier 5 (3.55%) $200: 7.10 + 6.10 = 13.20', () => expect(calcWhatnot({ price: 200, category: 'coins', tier: 't5' }).totalFees).toBe(13.2));
});

describe('Whatnot — fee bases', () => {
  it('shipping not in commission: $50 + $10 ship -> 4.00', () => expect(line(calcWhatnot({ price: 50, shipping: 10, category: 'sports' }), 'Commission')).toBe(4));
  it('tax in processing: $100 at 0% -> 3.20, at 10% -> 3.49', () => {
    expect(line(calcWhatnot({ price: 100 }), 'Payment processing fee')).toBe(3.2);
    expect(line(calcWhatnot({ price: 100, taxRate: 0.1 }), 'Payment processing fee')).toBe(3.49);
  });
});

describe('Whatnot — high-value order promotion ($1,500)', () => {
  it('$2,000 TCG with promo: 120 + 58.30 = 178.30', () => expect(calcWhatnot({ price: 2000, category: 'tcg', highValuePromo: true }).totalFees).toBe(178.3));
  it('$2,000 TCG without promo: 160 + 58.30 = 218.30', () => expect(calcWhatnot({ price: 2000, category: 'tcg' }).totalFees).toBe(218.3));
  it('$1,500 exactly: promo makes no difference, 120 + 43.80 = 163.80', () => {
    expect(calcWhatnot({ price: 1500, category: 'tcg', highValuePromo: true }).totalFees).toBe(163.8);
    expect(calcWhatnot({ price: 1500, category: 'tcg' }).totalFees).toBe(163.8);
  });
  it('$1,600: promo 166.70 vs no promo 174.70', () => {
    expect(calcWhatnot({ price: 1600, category: 'tcg', highValuePromo: true }).totalFees).toBe(166.7);
    expect(calcWhatnot({ price: 1600, category: 'tcg' }).totalFees).toBe(174.7);
  });
});

describe('Whatnot — reverse mode', () => {
  it('payout $100, sports standard -> $112.56 (112.55 gives 99.99)', () =>
    expect(solvePrice((p) => calcWhatnot({ price: p, category: 'sports' }), 100, 'payout')).toBe(112.56));
  it('payout $50, coins standard -> $54.03 (54.02 gives 49.99)', () =>
    expect(solvePrice((p) => calcWhatnot({ price: p, category: 'coins' }), 50, 'payout')).toBe(54.03));
});
