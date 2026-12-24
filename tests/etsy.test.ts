// Expected values hand-computed from Etsy's official rules (docs/fee-sources.md):
// listing $0.20; transaction 6.5% of item + shipping (not tax); processing 3% + $0.25 of item + shipping + tax;
// Offsite Ads 15% or 12% of item + shipping (not tax), max $100 per order.
import { describe, it, expect } from 'vitest';
import { calcEtsy } from '../src/calc/etsy';
import { solvePrice } from '../src/calc/core';

const line = (r: ReturnType<typeof calcEtsy>, l: string) => r.lines.find((x) => x.label === l)?.amount;

describe('Etsy — small and typical orders', () => {
  it('$2: 0.20 + 0.13 + (0.06 + 0.25) = 0.64', () => {
    const r = calcEtsy({ price: 2 });
    expect(r.totalFees).toBe(0.64);
    expect(r.payout).toBe(1.36);
  });
  it('$5.99: 0.20 + 0.39 + 0.43 = 1.02', () => expect(calcEtsy({ price: 5.99 }).totalFees).toBe(1.02));
  it('$10: 0.20 + 0.65 + 0.55 = 1.40, payout 8.60', () => {
    const r = calcEtsy({ price: 10 });
    expect(r.totalFees).toBe(1.4);
    expect(r.payout).toBe(8.6);
  });
  it('$25 + $5 shipping: 0.20 + 1.95 + 1.15 = 3.30, payout 26.70', () => {
    const r = calcEtsy({ price: 25, shipping: 5 });
    expect(r.totalFees).toBe(3.3);
    expect(r.payout).toBe(26.7);
  });
  it('$50 with 10% tax: 0.20 + 3.25 + (1.65 + 0.25) = 5.35, payout 44.65', () => {
    const r = calcEtsy({ price: 50, taxRate: 0.1 });
    expect(r.totalFees).toBe(5.35);
    expect(r.payout).toBe(44.65);
    expect(r.buyerTotal).toBe(55);
  });
  it('$100 + $10 shipping + 8% tax: 0.20 + 7.15 + 3.81 = 11.16', () => {
    const r = calcEtsy({ price: 100, shipping: 10, taxRate: 0.08 });
    expect(r.totalFees).toBe(11.16);
    expect(r.payout).toBe(98.84);
  });
  it('$5,000 large order: 0.20 + 325 + 150.25 = 475.45', () => expect(calcEtsy({ price: 5000 }).totalFees).toBe(475.45));
});

describe('Etsy — fee bases', () => {
  it('transaction fee excludes sales tax: $100 at 10% tax -> 6.50', () => expect(line(calcEtsy({ price: 100, taxRate: 0.1 }), 'Transaction fee')).toBe(6.5));
  it('processing includes tax: 0% -> 3.25, 10% -> 3.55', () => {
    expect(line(calcEtsy({ price: 100 }), 'Payment processing fee')).toBe(3.25);
    expect(line(calcEtsy({ price: 100, taxRate: 0.1 }), 'Payment processing fee')).toBe(3.55);
  });
  it('transaction fee includes shipping: $20 + $10 -> 1.95', () => expect(line(calcEtsy({ price: 20, shipping: 10 }), 'Transaction fee')).toBe(1.95));
  it('free shipping $30, cost 10, label 5: fees 3.30, profit 11.70, margin 39%', () => {
    const r = calcEtsy({ price: 30, itemCost: 10, labelCost: 5 });
    expect(r.totalFees).toBe(3.3);
    expect(r.profit).toBe(11.7);
    expect(r.margin).toBeCloseTo(0.39, 10);
  });
});

describe('Etsy — Offsite Ads', () => {
  it('15% on $100: total 24.95, payout 75.05', () => {
    const r = calcEtsy({ price: 100, offsiteAds: 'standard' });
    expect(r.totalFees).toBe(24.95);
    expect(r.payout).toBe(75.05);
  });
  it('12% on $100: total 21.95', () => expect(calcEtsy({ price: 100, offsiteAds: 'highVolume' }).totalFees).toBe(21.95));
  it('ads base excludes tax: $100 at 10% tax, 15% -> 15.00', () => expect(line(calcEtsy({ price: 100, taxRate: 0.1, offsiteAds: 'standard' }), 'Offsite Ads fee')).toBe(15));
  it('ads base includes shipping: $50 + $10, 15% -> 9.00', () => expect(line(calcEtsy({ price: 50, shipping: 10, offsiteAds: 'standard' }), 'Offsite Ads fee')).toBe(9));
  it('15% just below cap: $600 -> 90.00', () => expect(line(calcEtsy({ price: 600, offsiteAds: 'standard' }), 'Offsite Ads fee')).toBe(90));
  it('15% above cap: $700 -> capped at 100; total 0.20 + 45.50 + 21.25 + 100 = 166.95', () => {
    const r = calcEtsy({ price: 700, offsiteAds: 'standard' });
    expect(line(r, 'Offsite Ads fee')).toBe(100);
    expect(r.totalFees).toBe(166.95);
  });
  it('12% just below cap: $830 -> 99.60; total 0.20 + 53.95 + 25.15 + 99.60 = 178.90', () => {
    const r = calcEtsy({ price: 830, offsiteAds: 'highVolume' });
    expect(line(r, 'Offsite Ads fee')).toBe(99.6);
    expect(r.totalFees).toBe(178.9);
  });
  it('12% above cap: $1,000 -> 100; total 0.20 + 65 + 30.25 + 100 = 195.45', () =>
    expect(calcEtsy({ price: 1000, offsiteAds: 'highVolume' }).totalFees).toBe(195.45));
});

describe('Etsy — reverse mode', () => {
  it('payout $100 -> $110.99 (110.98 gives 99.99)', () => expect(solvePrice((p) => calcEtsy({ price: p }), 100, 'payout')).toBe(110.99));
  it('profit $20 with cost 10 + label 5 -> $39.18 (39.17 gives payout 34.99)', () =>
    expect(solvePrice((p) => calcEtsy({ price: p, itemCost: 10, labelCost: 5 }), 20, 'profit')).toBe(39.18));
});
