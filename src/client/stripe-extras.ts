// Stripe page helpers: comparison lines under the main result, and the "many payments" calculator.
// Used at build time (first view) and in the browser. All fees come from the tested calc functions.
import { calcStripe, stripeManyPayments, type StripeInput, type ManyMode } from '../calc/stripe';
import { usd } from '../calc/core';
import type { RenderOpts } from './render';

const share = (fee: number, amount: number) => `${((fee / amount) * 100).toFixed(2)}%`;

export function stripeExtras(i: StripeInput): RenderOpts['extras'] {
  if (!(i.amount > 0)) return [];
  const own = calcStripe(i);
  const toCard = i.method === 'ach';
  const alt = calcStripe({ ...i, method: toCard ? 'card' : 'ach' });
  return [
    { label: 'Fees as a share of the payment', value: share(own.totalFees, i.amount) },
    {
      label: toCard ? 'Same payment by online card' : 'Same payment by US bank (ACH)',
      note: toCard ? '2.9% + $0.30' : '0.8%, max $5',
      value: `You keep ${usd(alt.payout)}`,
    },
  ];
}

/** Result for "what will Stripe charge on many payments?". */
export function stripeManyHtml(total: number, count: number, mode: ManyMode): string {
  const r = stripeManyPayments(total, count, mode);
  if (!r) return '<p><strong>Enter a total and a whole number of payments</strong> to see the fees.</p>';
  const row = (a: string, b: string, strong = false) => `<tr><th scope="row">${strong ? `<strong>${a}</strong>` : a}</th><td>${strong ? `<strong>${b}</strong>` : b}</td></tr>`;
  const extra = r.fees - r.feesIfOne;
  const tip = count > 1 && extra >= 0.005
    ? `<p>One payment for the same total would cost ${usd(r.feesIfOne)}, which is <strong>${usd(extra)} less</strong>.</p>`
    : '';
  return `<table class="k-table"><tbody>${row('Average payment', usd(r.each))}${row('Stripe fees', usd(r.fees))}${row('Fees as a share of the total', share(r.fees, total))}${row('You keep', usd(r.payout), true)}</tbody></table>${tip}`;
}
