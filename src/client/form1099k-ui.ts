// Renders the 1099-K checker result. Used at build time (first view) and in the browser.
import { usd } from '../calc/core';
import { checkForm1099k, type Form1099kInput } from '../calc/form1099k';

const HIGHER = [
  'a sale eBay processed in late December but paid out in January',
  'a refund, shipping label or fee you left out',
  'money eBay is still holding or used to cover a charge',
];
const LOWER = [
  'sales tax or canceled orders included in your refunds figure (eBay leaves both off the form)',
  'fee or label credits you didn’t subtract',
  'refunds or fees you paid from your bank or card',
  'a January payout for sales from the year before',
  'a payout from a second eBay account, which gets its own form',
];
const list = (xs: string[]) => `<ul>${xs.map((x) => `<li>${x}</li>`).join('')}</ul>`;

export function form1099kHtml(i: Form1099kInput): string {
  const r = checkForm1099k(i);
  const rows = `<table class="k-table"><tbody>
<tr><th scope="row">Gross we’d expect on the form</th><td>${usd(r.expectedGross)}</td></tr>
<tr><th scope="row">Amount on your form</th><td>${usd(i.formAmount || 0)}</td></tr>
<tr><th scope="row"><strong>Still unexplained</strong></th><td><strong>${usd(Math.abs(r.gap))}</strong></td></tr>
</tbody></table>`;
  if (!i.formAmount) return '<p><strong>Enter the amount from your form</strong> to start.</p>';
  if (r.verdict === 'match') return `<p><strong>Your numbers match.</strong> The amounts you entered add up to your form, within $1. This doesn’t prove the form itself is right.</p>${rows}`;
  if (r.verdict === 'formHigher') return `<p><strong>Your form is ${usd(r.gap)} higher than we’d expect.</strong></p>${rows}<p>Check for:</p>${list(HIGHER)}`;
  return `<p><strong>Your form is ${usd(-r.gap)} lower than we’d expect.</strong></p>${rows}<p>Check for:</p>${list(LOWER)}`;
}
