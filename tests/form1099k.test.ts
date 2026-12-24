import { describe, expect, it } from 'vitest';
import { checkForm1099k } from '../src/calc/form1099k';

// Expected values worked out by hand from the rule: gross = payouts + fees + labels + refunds + other.
describe('eBay 1099-K checker: expected gross and gap', () => {
  const cases: [string, Parameters<typeof checkForm1099k>[0], number, number, string][] = [
    ['page example', { formAmount: 23790, payouts: 18200, fees: 3100, labels: 1450, refunds: 600 }, 23350, 440, 'formHigher'],
    ['full match', { formAmount: 23350, payouts: 18200, fees: 3100, labels: 1450, refunds: 600 }, 23350, 0, 'match'],
    ['fees only', { formAmount: 1000, payouts: 860, fees: 140 }, 1000, 0, 'match'],
    ['labels only', { formAmount: 500, payouts: 420, labels: 80 }, 500, 0, 'match'],
    ['refunds only', { formAmount: 500, payouts: 400, refunds: 100 }, 500, 0, 'match'],
    ['other only', { formAmount: 500, payouts: 475, other: 25 }, 500, 0, 'match'],
    ['nothing taken out', { formAmount: 300, payouts: 300 }, 300, 0, 'match'],
    ['form lower (sales tax counted by seller)', { formAmount: 20000, payouts: 17000, fees: 2800, refunds: 1800 }, 21600, -1600, 'formLower'],
    ['cents add up', { formAmount: 100.1, payouts: 85.33, fees: 14.77 }, 100.1, 0, 'match'],
    ['floating point cents', { formAmount: 0.3, payouts: 0.1, fees: 0.2 }, 0.3, 0, 'match'],
    ['$1.00 gap is still a match', { formAmount: 101, payouts: 100 }, 100, 1, 'match'],
    ['$1.01 gap is not', { formAmount: 101.01, payouts: 100 }, 100, 1.01, 'formHigher'],
    ['-$1.00 gap is still a match', { formAmount: 99, payouts: 100 }, 100, -1, 'match'],
    ['-$1.01 gap is not', { formAmount: 98.99, payouts: 100 }, 100, -1.01, 'formLower'],
    ['large seller', { formAmount: 1250000, payouts: 1000000, fees: 170000, labels: 60000, refunds: 20000 }, 1250000, 0, 'match'],
    ['refund paid from the bank after payout', { formAmount: 100, payouts: 87, fees: 13, refunds: 100, paidIn: 100 }, 100, 0, 'match'],
    ['fees charged to a card', { formAmount: 1000, payouts: 1000, fees: 130, paidIn: 130 }, 1000, 0, 'match'],
    ['part of a refund paid from the bank', { formAmount: 500, payouts: 400, fees: 65, refunds: 60, paidIn: 25 }, 500, 0, 'match'],
    ['empty form', { formAmount: 0, payouts: 0 }, 0, 0, 'match'],
    ['negative inputs are ignored', { formAmount: 100, payouts: 100, fees: -50 }, 100, 0, 'match'],
    ['invalid inputs are ignored', { formAmount: 100, payouts: 100, fees: NaN }, 100, 0, 'match'],
  ];
  it.each(cases)('%s', (_n, input, expected, gap, verdict) => {
    const r = checkForm1099k(input);
    expect(r.expectedGross).toBe(expected);
    expect(r.gap).toBeCloseTo(gap, 2);
    expect(r.verdict).toBe(verdict);
  });
});

describe('eBay 1099-K checker: share explained', () => {
  it('page example: first gap $5,590, $440 left, about 92% explained', () => {
    const r = checkForm1099k({ formAmount: 23790, payouts: 18200, fees: 3100, labels: 1450, refunds: 600 });
    expect(r.firstGap).toBe(5590);
    expect(r.explained).toBeCloseTo(1 - 440 / 5590, 6);
  });
  it('is 1 when fully explained', () => {
    expect(checkForm1099k({ formAmount: 1000, payouts: 860, fees: 140 }).explained).toBe(1);
  });
  it('is 0 when nothing was entered', () => {
    expect(checkForm1099k({ formAmount: 1000, payouts: 860 }).explained).toBe(0);
  });
  it('is null when there was no gap to start with', () => {
    expect(checkForm1099k({ formAmount: 300, payouts: 300 }).explained).toBeNull();
  });
  it('never goes below 0 when the amounts overshoot', () => {
    expect(checkForm1099k({ formAmount: 1000, payouts: 900, fees: 900 }).explained).toBe(0);
  });
});
