// Venmo page helpers: comparison lines under the main result, and the "send or cash out" mini calculator.
// Used at build time (first view) and in the browser. All fees come from the tested calc functions.
import { calcVenmo, venmoSendFee, type VenmoType } from '../calc/venmo';
import { usd } from '../calc/core';
import type { RenderOpts } from './render';

const share = (fee: number, amount: number) => `${((fee / amount) * 100).toFixed(2)}%`;

export function venmoExtras(v: { amount: number; type: VenmoType; instantTransfer?: boolean }): RenderOpts['extras'] {
  if (!(v.amount > 0)) return [];
  const own = calcVenmo(v);
  // Charity profiles have the same rate as business profiles, so compare both with a personal account.
  const other: VenmoType = v.type === 'business' || v.type === 'charity' ? 'goodsServices' : 'business';
  const alt = calcVenmo({ ...v, type: other });
  return [
    { label: 'Fees as a share of the payment', value: share(own.totalFees, v.amount) },
    {
      label: other === 'business' ? 'Same payment to a business profile' : 'Same payment to a personal account',
      note: other === 'business' ? '1.9% + $0.10' : 'marked as goods and services, 2.99%',
      value: `You keep ${usd(alt.payout)}`,
    },
  ];
}

export type MoveMode = 'credit' | 'free' | 'instant';

/** Result for "what does it cost to send or cash out this amount?". */
export function venmoMoveHtml(amount: number, mode: MoveMode): string {
  if (!(amount > 0)) return '<p><strong>Enter an amount</strong> to see the fee.</p>';
  const fee = mode === 'credit' ? venmoSendFee(amount, 'creditCard')
    : mode === 'free' ? venmoSendFee(amount, 'balance')
      : calcVenmo({ amount, type: 'friends', instantTransfer: true }).totalFees;
  const end = mode === 'instant' ? amount - fee : amount + fee;
  const row = (a: string, b: string, strong = false) => `<tr><th scope="row">${strong ? `<strong>${a}</strong>` : a}</th><td>${strong ? `<strong>${b}</strong>` : b}</td></tr>`;
  const tip = mode === 'credit'
    ? `<p>Pay from your Venmo balance, bank or debit card instead and the fee is <strong>$0.00</strong>.</p>`
    : mode === 'instant'
      ? `<p>A standard transfer costs <strong>$0.00</strong> and usually takes 1–3 business days to a bank.</p>`
      : `<p>The person you pay may still owe a seller fee if you mark it as goods and services.</p>`;
  return `<table class="k-table"><tbody>${row(mode === 'instant' ? 'Amount moved' : 'They receive', usd(amount))}${row('Venmo fee', usd(fee))}${row(mode === 'instant' ? 'Arrives in your account' : 'You pay in total', usd(end), true)}</tbody></table>${tip}`;
}
