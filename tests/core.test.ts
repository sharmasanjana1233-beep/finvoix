import { describe, it, expect } from 'vitest';
import { roundCents, tiered, finalize, solvePrice } from '../src/calc/core';

describe('roundCents', () => {
  it('rounds half up', () => expect(roundCents(1.005)).toBe(1.01));
  it('rounds down below half', () => expect(roundCents(2.344)).toBe(2.34));
  it('handles float noise', () => expect(roundCents(0.1 + 0.2)).toBe(0.3));
  it('handles negatives symmetrically', () => expect(roundCents(-1.005)).toBe(-1.01));
});

describe('tiered', () => {
  const tiers = [
    { upTo: 100, rate: 0.1 },
    { upTo: null, rate: 0.05 },
  ];
  it('below boundary uses first rate only', () => expect(tiered(50, tiers)).toBeCloseTo(5, 10));
  it('at boundary', () => expect(tiered(100, tiers)).toBeCloseTo(10, 10));
  // 100*0.10 + 100*0.05 = 15
  it('above boundary slices', () => expect(tiered(200, tiers)).toBeCloseTo(15, 10));
  it('zero', () => expect(tiered(0, tiers)).toBe(0));
});

describe('finalize', () => {
  it('rounds lines then sums; computes margin and ROI', () => {
    // revenue 50, fees 6.666 -> 6.67 and 0.3, payout 43.03, cost 20 + label 5 -> profit 18.03
    const b = finalize(50, 4, [{ label: 'a', amount: 6.666 }, { label: 'b', amount: 0.3 }], { itemCost: 20, labelCost: 5 });
    expect(b.totalFees).toBe(6.97);
    expect(b.payout).toBe(43.03);
    expect(b.profit).toBe(18.03);
    expect(b.buyerTotal).toBe(54);
    expect(b.margin).toBeCloseTo(18.03 / 50, 10);
    expect(b.roi).toBeCloseTo(18.03 / 20, 10);
  });
  it('ROI null when item cost is 0', () => expect(finalize(10, 0, []).roi).toBeNull());
});

describe('solvePrice', () => {
  // 10% fee: payout = 0.9p. Target 90 -> p = 100.00
  const simple = (p: number) => finalize(p, 0, [{ label: 'fee', amount: p * 0.1 }]);
  it('finds exact price', () => expect(solvePrice(simple, 90, 'payout')).toBe(100));
  // target 10 -> p >= 11.111.. -> 11.12 (11.11 gives 9.999 -> 10.00 after rounding? fee 1.111->1.11, payout 10.00)
  it('finds lowest cent that reaches target after rounding', () => expect(solvePrice(simple, 10, 'payout')).toBe(11.11));
  // Flat 2.95 below 15, 20% at/above 15: payout(14.97)=12.02 while payout(15.00)=12.00
  const stepped = (p: number) => finalize(p, 0, [{ label: 'fee', amount: p < 15 ? 2.95 : p * 0.2 }]);
  it('handles non-monotonic thresholds via breakpoints', () => expect(solvePrice(stepped, 12.01, 'payout', [15])).toBe(14.96));
  it('returns null when unreachable', () => expect(solvePrice(simple, 1e9, 'payout')).toBeNull());
});
