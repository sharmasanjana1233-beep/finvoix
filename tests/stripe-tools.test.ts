import { describe, expect, it } from 'vitest';
import { calcStripe, stripeManyPayments } from '../src/calc/stripe';
import { solvePrice } from '../src/calc/core';
import { stripeExtras, stripeManyHtml } from '../src/client/stripe-extras';

const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Worked out by hand from Stripe's US pages (docs/fee-sources.md, 2026-12-17):
// Invoicing 0.4% Starter / 0.5% Plus, Subscriptions 0.7%, all on top of the payment fee.
describe('Stripe invoicing and subscriptions', () => {
  it('$100 invoice by card: 3.20 + 0.40', () => expect(calcStripe({ amount: 100, service: 'invoice' }).totalFees).toBe(3.6));
  it('$100 Invoicing Plus by card: 3.20 + 0.50', () => expect(calcStripe({ amount: 100, service: 'invoicePlus' }).totalFees).toBe(3.7));
  it('$100 subscription by card: 3.20 + 0.70', () => expect(calcStripe({ amount: 100, service: 'subscription' }).totalFees).toBe(3.9));
  it('$1,000 invoice by ACH: 5 + 4', () => expect(calcStripe({ amount: 1000, method: 'ach', service: 'invoice' }).totalFees).toBe(9));
  it('$5,000 invoice by card: 145.30 + 20', () => expect(calcStripe({ amount: 5000, service: 'invoice' }).totalFees).toBe(165.3));
  it('$100 international subscription: 4.70 + 0.70', () => expect(calcStripe({ amount: 100, international: true, service: 'subscription' }).totalFees).toBe(5.4));
  it('in person: no invoicing fee', () => expect(calcStripe({ amount: 100, method: 'terminal', service: 'invoice' }).totalFees).toBe(2.75));
  it('"none" changes nothing', () => expect(calcStripe({ amount: 100, service: 'none' }).totalFees).toBe(3.2));
  // (100 + 0.30) / (1 - 0.033) = 103.7229 -> 103.72: fee 3.7228 -> payout 99.9972 -> $100.00
  it('reverse: keep $100 from a card invoice', () => expect(solvePrice((p) => calcStripe({ amount: p, service: 'invoice' }), 100, 'payout')).toBe(103.72));
});

describe('many payments', () => {
  // 2.9% x 10,000 = 290 + 200 x 0.30 = 60
  it('$10,000 over 200 card payments', () => expect(stripeManyPayments(10000, 200, 'card')).toMatchObject({ each: 50, fees: 350, payout: 9650, feesIfOne: 290.3 }));
  // 34.80 + 12 x 0.30 = 38.40; one payment 35.10
  it('$1,200 in 12 card payments', () => expect(stripeManyPayments(1200, 12, 'card')).toMatchObject({ fees: 38.4, feesIfOne: 35.1 }));
  // 290 + 60 + 70
  it('$10,000 over 200 subscription payments', () => expect(stripeManyPayments(10000, 200, 'subscription')!.fees).toBe(420));
  // each 2,000: capped at 5 x 5
  it('$10,000 in 5 ACH payments', () => expect(stripeManyPayments(10000, 5, 'ach')).toMatchObject({ fees: 25, feesIfOne: 5 }));
  // each 100: 0.80 x 100
  it('$10,000 in 100 ACH payments', () => expect(stripeManyPayments(10000, 100, 'ach')!.fees).toBe(80));
  it.each([[0, 5], [100, 0], [100, 1.5], [-5, 2]])('rejects %d / %d', (t, n) => expect(stripeManyPayments(t, n, 'card')).toBeNull());
  it('explains the cost of splitting', () => expect(text(stripeManyHtml(1200, 12, 'card'))).toContain('would cost $35.10, which is $3.30 less'));
  it('no split note for one payment', () => expect(text(stripeManyHtml(1200, 1, 'card'))).not.toContain('same total'));
});

describe('comparison lines', () => {
  it('card shows the ACH result', () => expect(stripeExtras({ amount: 1000 })!.map((e) => e.value)).toEqual(['2.93%', 'You keep $995.00']));
  it('ACH shows the card result', () => expect(stripeExtras({ amount: 1000, method: 'ach' })!.map((e) => e.value)).toEqual(['0.50%', 'You keep $970.70']));
  it('is empty without an amount', () => expect(stripeExtras({ amount: 0 })).toEqual([]));
});
