import { describe, expect, it } from 'vitest';
import { calcVenmo } from '../src/calc/venmo';
import { venmoExtras, venmoMoveHtml } from '../src/client/venmo-extras';

const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Expected values worked out by hand from Venmo's fee page.
describe('charity profile', () => {
  it.each([[100, 2, 98], [1000, 19.1, 980.9]])('$%d', (amount, fee, payout) => {
    const r = calcVenmo({ amount, type: 'charity' });
    expect([r.totalFees, r.payout]).toEqual([fee, payout]);
  });
});

describe('sending and Instant Transfer calculator', () => {
  it('credit card: 3% on top', () => {
    const t = text(venmoMoveHtml(1000, 'credit'));
    expect(t).toContain('Venmo fee $30.00');
    expect(t).toContain('You pay in total $1,030.00');
  });
  it('balance, bank or debit: free', () => {
    const t = text(venmoMoveHtml(2000, 'free'));
    expect(t).toContain('Venmo fee $0.00');
    expect(t).toContain('You pay in total $2,000.00');
  });
  it.each([
    [300, '$5.25', '$294.75'],
    [10, '$0.25', '$9.75'], // minimum
    [2000, '$25.00', '$1,975.00'], // cap
  ])('instant transfer of $%d', (amount, fee, arrives) => {
    const t = text(venmoMoveHtml(amount, 'instant'));
    expect(t).toContain(`Venmo fee ${fee}`);
    expect(t).toContain(`Arrives in your account ${arrives}`);
  });
  it('asks for an amount when empty', () => {
    expect(text(venmoMoveHtml(0, 'credit'))).toContain('Enter an amount');
  });
});

describe('comparison lines', () => {
  it('goods and services shows the business profile result', () => {
    const x = venmoExtras({ amount: 500, type: 'goodsServices' })!;
    // 2.99% of 500 = 14.95; business: 9.50 + 0.10 = 9.60 -> 490.40
    expect(x.map((e) => e.value)).toEqual(['2.99%', 'You keep $490.40']);
  });
  it('business profile shows the personal account result', () => {
    const x = venmoExtras({ amount: 500, type: 'business' })!;
    expect(x.map((e) => e.value)).toEqual(['1.92%', 'You keep $485.05']);
  });
  it('is empty without an amount', () => {
    expect(venmoExtras({ amount: 0, type: 'business' })).toEqual([]);
  });
});
