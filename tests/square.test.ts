// Expected values hand-computed from Square's official US pricing page (docs/fee-sources.md).
import { describe, it, expect } from 'vitest';
import { calcSquare, type SquareInput } from '../src/calc/square';
import { solvePrice } from '../src/calc/core';

const f = (i: SquareInput) => calcSquare(i).totalFees;

describe('Square — in person (2.6% / 2.5% / 2.4% + 15¢)', () => {
  it('Free $1: 0.176 -> 0.18', () => expect(f({ amount: 1 })).toBe(0.18));
  it('Free $10: 0.41', () => expect(f({ amount: 10 })).toBe(0.41));
  it('Free $100: 2.75', () => expect(f({ amount: 100 })).toBe(2.75));
  it('Plus $100: 2.65', () => expect(f({ amount: 100, plan: 'plus' })).toBe(2.65));
  it('Premium $100: 2.55', () => expect(f({ amount: 100, plan: 'premium' })).toBe(2.55));
  it('Free $100 with $40 cost: profit 57.25', () => expect(calcSquare({ amount: 100, itemCost: 40 }).profit).toBe(57.25));
  it('$0: no fee', () => expect(f({ amount: 0 })).toBe(0));
});

describe('Square — online/invoice cards and manual entry', () => {
  it('Free online $100: 3.30 + 0.30 = 3.60', () => expect(f({ amount: 100, method: 'online' })).toBe(3.6));
  it('Plus online $100: 3.20', () => expect(f({ amount: 100, method: 'online', plan: 'plus' })).toBe(3.2));
  it('Premium online $50: 1.75', () => expect(f({ amount: 50, method: 'online', plan: 'premium' })).toBe(1.75));
  it('Manual $100: 3.65', () => expect(f({ amount: 100, method: 'manual' })).toBe(3.65));
  it('Manual $20: 0.85', () => expect(f({ amount: 20, method: 'manual', plan: 'plus' })).toBe(0.85));
});

describe('Square — ACH invoice (1%, min $1; Plus/Premium max $10)', () => {
  it('Free $50: 0.50 -> min 1.00', () => expect(f({ amount: 50, method: 'achInvoice' })).toBe(1));
  it('Free $100: 1.00', () => expect(f({ amount: 100, method: 'achInvoice' })).toBe(1));
  it('Free $2,000: 20.00 (no cap printed for Free)', () => expect(f({ amount: 2000, method: 'achInvoice' })).toBe(20));
  it('Plus $50: min 1.00', () => expect(f({ amount: 50, method: 'achInvoice', plan: 'plus' })).toBe(1));
  it('Plus $999: 9.99', () => expect(f({ amount: 999, method: 'achInvoice', plan: 'plus' })).toBe(9.99));
  it('Plus $2,000: 10.00 (cap)', () => expect(f({ amount: 2000, method: 'achInvoice', plan: 'plus' })).toBe(10));
});

// International-card add-on: no longer published by Square (re-checked 2026-12-07), so it is not modelled.
// The two +1.5% cases were removed because their expected values no longer come from an official page.
describe('Square — international add-on not modelled', () => {
  it('ACH ignores the international flag: Plus $100 -> 1.00', () => expect(f({ amount: 100, method: 'achInvoice', plan: 'plus', international: true })).toBe(1));
});

describe('Square — reverse mode', () => {
  it('Free in person: receive $100 -> charge $102.82', () => expect(solvePrice((p) => calcSquare({ amount: p }), 100, 'payout')).toBe(102.82));
  it('Plus ACH: receive $1,000 -> charge $1,010.00', () => expect(solvePrice((p) => calcSquare({ amount: p, method: 'achInvoice', plan: 'plus' }), 1000, 'payout')).toBe(1010));
});
