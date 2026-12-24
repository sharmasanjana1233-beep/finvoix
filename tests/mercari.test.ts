// Expected values hand-computed from Mercari's official help pages (docs/fee-sources.md):
// selling fee 10% of item + buyer-paid shipping; no payment processing fee; Instant Pay $3 flat.
import { describe, it, expect } from 'vitest';
import { calcMercari } from '../src/calc/mercari';
import { solvePrice } from '../src/calc/core';

const payout = (p: number) => calcMercari({ price: p }).payout;

describe('Mercari — selling fee', () => {
  it('$5 -> 4.50', () => expect(payout(5)).toBe(4.5));
  it('$7.77 -> 0.78 fee, 6.99', () => expect(payout(7.77)).toBe(6.99));
  it('$10 -> 9.00', () => expect(payout(10)).toBe(9));
  it('$12.34 -> 1.23 fee, 11.11', () => expect(payout(12.34)).toBe(11.11));
  it('$33.33 -> 3.33 fee, 30.00', () => expect(payout(33.33)).toBe(30));
  it('$50 -> 45.00', () => expect(payout(50)).toBe(45));
  it('$99.99 -> 10.00 fee, 89.99', () => expect(payout(99.99)).toBe(89.99));
  it('$100 -> 90.00', () => expect(payout(100)).toBe(90));
  it('$1,000 -> fee 100', () => expect(calcMercari({ price: 1000 }).totalFees).toBe(100));
  it('$5,000 -> fee 500', () => expect(calcMercari({ price: 5000 }).totalFees).toBe(500));
  it('$0 -> no fee', () => expect(calcMercari({ price: 0, instantPay: true }).totalFees).toBe(0));
});

describe('Mercari — shipping', () => {
  it('fee includes buyer-paid shipping: $10 + $10 -> 2.00', () => expect(calcMercari({ price: 10, buyerShipping: 10 }).totalFees).toBe(2));
  it('$25 + $5 buyer shipping, $5 label: fee 3.00, payout 27, profit 22', () => {
    const r = calcMercari({ price: 25, buyerShipping: 5, labelCost: 5 });
    expect(r.totalFees).toBe(3);
    expect(r.payout).toBe(27);
    expect(r.profit).toBe(22);
  });
  it('$19.99 + $6.99 shipping: 2.698 -> 2.70, payout 24.28', () => expect(calcMercari({ price: 19.99, buyerShipping: 6.99 }).payout).toBe(24.28));
  it('free shipping $30, seller label 6, cost 10: profit 11', () => expect(calcMercari({ price: 30, labelCost: 6, itemCost: 10 }).profit).toBe(11));
  it('$40, cost 20: profit 16, margin 40%, ROI 80%', () => {
    const r = calcMercari({ price: 40, itemCost: 20 });
    expect(r.profit).toBe(16);
    expect(r.margin).toBeCloseTo(0.4, 10);
    expect(r.roi).toBeCloseTo(0.8, 10);
  });
});

describe('Mercari — Instant Pay', () => {
  it('$50 with Instant Pay: 5 + 3 = 8, payout 42', () => expect(calcMercari({ price: 50, instantPay: true }).payout).toBe(42));
  it('$10 with Instant Pay: 1 + 3 = 4, payout 6', () => expect(calcMercari({ price: 10, instantPay: true }).payout).toBe(6));
});

describe('Mercari — reverse mode', () => {
  it('payout $90 -> $100.00', () => expect(solvePrice((p) => calcMercari({ price: p }), 90, 'payout')).toBe(100));
  it('profit $20, cost 10, label 5, buyer ship 5 -> $33.89', () =>
    expect(solvePrice((p) => calcMercari({ price: p, buyerShipping: 5, itemCost: 10, labelCost: 5 }), 20, 'profit')).toBe(33.89));
  it('payout $50 with Instant Pay -> $58.89', () => expect(solvePrice((p) => calcMercari({ price: p, instantPay: true }), 50, 'payout')).toBe(58.89));
});
