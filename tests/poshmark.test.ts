// Expected values hand-computed from Poshmark's official Fee Policy (docs/fee-sources.md):
// under $15: flat $2.95; $15 and above: 20%.
import { describe, it, expect } from 'vitest';
import { calcPoshmark, poshmarkBreakpoints } from '../src/calc/poshmark';
import { solvePrice } from '../src/calc/core';

const payout = (p: number) => calcPoshmark({ price: p }).payout;

describe('Poshmark — under $15 (flat $2.95)', () => {
  it('$3 -> 0.05', () => expect(payout(3)).toBe(0.05));
  it('$5 -> 2.05', () => expect(payout(5)).toBe(2.05));
  it('$7.77 -> 4.82', () => expect(payout(7.77)).toBe(4.82));
  it('$10 -> 7.05', () => expect(payout(10)).toBe(7.05));
  it('$14.99 -> 12.04', () => expect(payout(14.99)).toBe(12.04));
});

describe('Poshmark — $15 and above (20%)', () => {
  it('$15.00 -> fee 3.00, 12.00', () => {
    const r = calcPoshmark({ price: 15 });
    expect(r.totalFees).toBe(3);
    expect(r.payout).toBe(12);
  });
  it('$15.01 -> 3.002 -> 3.00, 12.01', () => expect(payout(15.01)).toBe(12.01));
  it('$20 -> 16.00', () => expect(payout(20)).toBe(16));
  it('$25 -> 20.00', () => expect(payout(25)).toBe(20));
  it('$33.33 -> 6.666 -> 6.67, 26.66', () => expect(payout(33.33)).toBe(26.66));
  it('$50 -> 40.00', () => expect(payout(50)).toBe(40));
  it('$100 -> 80.00', () => expect(payout(100)).toBe(80));
  it('$250 -> 200.00', () => expect(payout(250)).toBe(200));
  it('$1,000 -> 800.00', () => expect(payout(1000)).toBe(800));
  it('$14.99 pays out more than $15.00 (threshold dip)', () => expect(payout(14.99)).toBeGreaterThan(payout(15)));
  it('$0 -> no fee', () => expect(calcPoshmark({ price: 0 }).totalFees).toBe(0));
});

describe('Poshmark — profit', () => {
  it('$40, cost 12: payout 32, profit 20, margin 50%, ROI 166.7%', () => {
    const r = calcPoshmark({ price: 40, itemCost: 12 });
    expect(r.profit).toBe(20);
    expect(r.margin).toBeCloseTo(0.5, 10);
    expect(r.roi).toBeCloseTo(20 / 12, 10);
  });
  it('$40 with a $3 label upgrade: profit 29', () => expect(calcPoshmark({ price: 40, labelCost: 3 }).profit).toBe(29));
});

describe('Poshmark — reverse mode', () => {
  const bp = poshmarkBreakpoints();
  it('payout 12.01 -> $14.96 (below threshold, not $15.02)', () => expect(solvePrice((p) => calcPoshmark({ price: p }), 12.01, 'payout', bp)).toBe(14.96));
  it('payout 12.05 -> $15.06 (max below $15 is 12.04)', () => expect(solvePrice((p) => calcPoshmark({ price: p }), 12.05, 'payout', bp)).toBe(15.06));
  it('payout 5 -> $7.95', () => expect(solvePrice((p) => calcPoshmark({ price: p }), 5, 'payout', bp)).toBe(7.95));
  it('profit 20 with cost 10 -> $37.50', () => expect(solvePrice((p) => calcPoshmark({ price: p, itemCost: 10 }), 20, 'profit', bp)).toBe(37.5));
});
