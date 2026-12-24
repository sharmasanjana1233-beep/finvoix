// Expected values hand-computed from Stripe's official US pricing page (docs/fee-sources.md):
// cards 2.9% + 30¢ (+0.5% manual, +1.5% international, +1% conversion); ACH 0.8% max $5;
// Terminal 2.7% + 5¢ (+1.5% international, +$0.10 Tap to Pay); Instant Payouts 1.5%, min 50¢.
import { describe, it, expect } from 'vitest';
import { calcStripe } from '../src/calc/stripe';
import { solvePrice } from '../src/calc/core';

const fees = (r: ReturnType<typeof calcStripe>) => r.totalFees;

describe('Stripe — online cards', () => {
  it('$1: 0.329 -> 0.33', () => expect(fees(calcStripe({ amount: 1 }))).toBe(0.33));
  it('$10: 0.59, payout 9.41', () => expect(calcStripe({ amount: 10 }).payout).toBe(9.41));
  it('$50: 1.75', () => expect(fees(calcStripe({ amount: 50 }))).toBe(1.75));
  it('$100: 3.20, payout 96.80', () => expect(calcStripe({ amount: 100 }).payout).toBe(96.8));
  it('$1,000: 29.30', () => expect(fees(calcStripe({ amount: 1000 }))).toBe(29.3));
  it('$100 international: 3.20 + 1.50 = 4.70', () => expect(fees(calcStripe({ amount: 100, international: true }))).toBe(4.7));
  it('$100 manual entry: 3.20 + 0.50 = 3.70', () => expect(fees(calcStripe({ amount: 100, manualEntry: true }))).toBe(3.7));
  it('$100 international + conversion: 3.20 + 1.50 + 1.00 = 5.70', () =>
    expect(fees(calcStripe({ amount: 100, international: true, currencyConversion: true }))).toBe(5.7));
  it('$100 with $40 cost: profit 56.80', () => expect(calcStripe({ amount: 100, itemCost: 40 }).profit).toBe(56.8));
  it('$0: no fees', () => expect(fees(calcStripe({ amount: 0 }))).toBe(0));
});

describe('Stripe — ACH Direct Debit (0.8%, max $5)', () => {
  it('$100: 0.80', () => expect(fees(calcStripe({ amount: 100, method: 'ach' }))).toBe(0.8));
  it('$624: 4.992 -> 4.99', () => expect(fees(calcStripe({ amount: 624, method: 'ach' }))).toBe(4.99));
  it('$625: 5.00 (cap)', () => expect(fees(calcStripe({ amount: 625, method: 'ach' }))).toBe(5));
  it('$10,000: 5.00', () => expect(fees(calcStripe({ amount: 10000, method: 'ach' }))).toBe(5));
});

describe('Stripe — Terminal (in person)', () => {
  it('$100: 2.70 + 0.05 = 2.75', () => expect(fees(calcStripe({ amount: 100, method: 'terminal' }))).toBe(2.75));
  it('$100 international: 2.75 + 1.50 = 4.25', () => expect(fees(calcStripe({ amount: 100, method: 'terminal', international: true }))).toBe(4.25));
  it('$100 Tap to Pay: 2.75 + 0.10 = 2.85', () => expect(fees(calcStripe({ amount: 100, method: 'terminal', tapToPay: true }))).toBe(2.85));
  it('Tap to Pay add-on ignored for online cards', () => expect(fees(calcStripe({ amount: 100, tapToPay: true }))).toBe(3.2));
});

describe('Stripe — Instant Payouts (1.5%, min 50¢)', () => {
  it('$100 card: net 96.80 x 1.5% = 1.45; total 4.65', () => expect(fees(calcStripe({ amount: 100, instantPayout: true }))).toBe(4.65));
  it('$20 card: 0.88 + min 0.50 = 1.38', () => expect(fees(calcStripe({ amount: 20, instantPayout: true }))).toBe(1.38));
  it('$40 card: 1.46 + 38.54 x 1.5% = 0.58 -> 2.04', () => expect(fees(calcStripe({ amount: 40, instantPayout: true }))).toBe(2.04));
});

describe('Stripe — reverse mode', () => {
  it('card: receive $100 -> charge $103.30', () => expect(solvePrice((p) => calcStripe({ amount: p }), 100, 'payout')).toBe(103.3));
  it('ACH: receive $1,000 -> charge $1,005.00 (cap)', () => expect(solvePrice((p) => calcStripe({ amount: p, method: 'ach' }), 1000, 'payout')).toBe(1005));
});
