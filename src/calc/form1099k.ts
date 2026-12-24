// eBay 1099-K mismatch checker. Pure function, no fee rates.
// Rule (docs/fee-sources.md, "eBay 1099-K"): the form shows GROSS payments. Fees, refunds and other
// adjustments are not subtracted; sales tax and canceled transactions are left out.
// So: payouts + everything eBay took out - money the seller paid in to cover it = expected gross.
// Example: $100 sale, $13 fees, $87 paid out, then a $100 refund paid from the bank: 87 + 13 + 100 - 100 = 100.
import { roundCents } from './core';

export interface Form1099kInput {
  /** Gross amount on the form (Box 1a). */
  formAmount: number;
  /** Money eBay paid out for the year. */
  payouts: number;
  /** Selling fees, including Promoted Listings, after any fee credits. */
  fees?: number;
  /** Shipping labels bought through eBay. */
  labels?: number;
  /** Refunds given to buyers. */
  refunds?: number;
  /** Anything else eBay took before payout, e.g. donations. */
  other?: number;
  /** Money the seller paid eBay from a bank account or card (refunds, fees, labels, negative balance). */
  paidIn?: number;
}

export type Verdict = 'match' | 'formHigher' | 'formLower';

export interface Form1099kResult {
  expectedGross: number;
  /** Form amount minus expected gross. Positive: the form is higher. */
  gap: number;
  /** Gap before adding fees, labels, refunds back: what the seller first notices. */
  firstGap: number;
  /** Share of the first gap explained by the amounts entered, 0..1 (null when there was no first gap). */
  explained: number | null;
  verdict: Verdict;
}

/** Differences this small are rounding or a few cents of credits, not a problem. */
export const TOLERANCE = 1;

const pos = (x?: number) => (x && Number.isFinite(x) && x > 0 ? x : 0);

export function checkForm1099k(i: Form1099kInput): Form1099kResult {
  const form = pos(i.formAmount);
  const payouts = pos(i.payouts);
  const expectedGross = roundCents(payouts + pos(i.fees) + pos(i.labels) + pos(i.refunds) + pos(i.other) - pos(i.paidIn));
  const gap = roundCents(form - expectedGross);
  const firstGap = roundCents(form - payouts);
  const explained = firstGap === 0 ? null : Math.min(1, Math.max(0, 1 - Math.abs(gap) / Math.abs(firstGap)));
  const verdict: Verdict = Math.abs(gap) <= TOLERANCE ? 'match' : gap > 0 ? 'formHigher' : 'formLower';
  return { expectedGross, gap, firstGap, explained, verdict };
}
