// PayPal page helpers: comparison lines under the main result, and the "send or cash out" calculator.
// Used at build time (first view) and in the browser. All fees come from the tested calc functions.
import { calcPaypal, paypalInstantFee, paypalSendFee, type PaypalInput } from '../calc/paypal';
import { usd } from '../calc/core';
import type { RenderOpts } from './render';

const share = (fee: number, amount: number) => `${((fee / amount) * 100).toFixed(2)}%`;

export function paypalExtras(i: PaypalInput): RenderOpts['extras'] {
  if (!(i.amount > 0)) return [];
  const toCheckout = i.type === 'goodsServices';
  const alt = calcPaypal({ ...i, type: toCheckout ? 'checkout' : 'goodsServices' });
  return [
    { label: 'Fees as a share of the payment', value: share(calcPaypal(i).totalFees, i.amount) },
    {
      label: toCheckout ? 'Same payment through PayPal Checkout' : 'Same payment as goods and services',
      note: toCheckout ? '3.49% + $0.49' : '2.99%',
      value: `You keep ${usd(alt.payout)}`,
    },
  ];
}

export type MoveMode = 'bank' | 'card' | 'bankAbroad' | 'cardAbroad' | 'personal' | 'business';

/** Result for "what does it cost to send this to a friend, or cash it out?". */
export function paypalMoveHtml(amount: number, mode: MoveMode): string {
  if (!(amount > 0)) return '<p><strong>Enter an amount</strong> to see the fee.</p>';
  const cashOut = mode === 'personal' || mode === 'business';
  const fee = cashOut
    ? paypalInstantFee(amount, mode)
    : paypalSendFee(amount, mode.startsWith('card') ? 'card' : 'bank', mode.endsWith('Abroad'));
  if (cashOut && fee >= amount) return '<p>That amount is too small for an instant transfer.</p>';
  const row = (a: string, b: string, strong = false) => `<tr><th scope="row">${strong ? `<strong>${a}</strong>` : a}</th><td>${strong ? `<strong>${b}</strong>` : b}</td></tr>`;
  const tip = cashOut
    ? '<p>A standard transfer is <strong>free</strong> if there’s no currency conversion.</p>'
    : mode.startsWith('card')
      ? `<p>From your PayPal balance or bank, the fee would be <strong>${usd(paypalSendFee(amount, 'bank', mode === 'cardAbroad'))}</strong>.</p>`
      : '<p>Only for personal payments, not for buying or selling.</p>';
  return `<table class="k-table"><tbody>${row(cashOut ? 'Amount moved' : 'They receive', usd(amount))}${row('PayPal fee', usd(fee))}${row(cashOut ? 'Arrives in your account' : 'You pay in total', usd(cashOut ? amount - fee : amount + fee), true)}</tbody></table>${tip}`;
}
