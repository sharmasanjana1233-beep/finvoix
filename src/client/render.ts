// Pure HTML renderer for calculator results. Used at build time (initial, no-JS result)
// and in the browser (live updates). Shows a min–max range when inputs are uncertain.
// Display only: all numbers come from the Breakdown produced by the tested calc functions.
import type { Breakdown } from '../calc/core';
import { usd } from '../calc/core';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function money(a: number, b: number): string {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return lo === hi ? usd(lo) : `${usd(lo)} – ${usd(hi)}`;
}
function percent(a: number | null, b: number | null): string {
  if (a === null || b === null) return '—';
  const f = (x: number) => `${(x * 100).toFixed(1)}%`;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return f(lo) === f(hi) ? f(lo) : `${f(lo)} – ${f(hi)}`;
}
const pctW = (x: number, total: number) => `${Math.max(0, (x / total) * 100).toFixed(2)}%`;

export interface RenderOpts {
  /** Reverse mode: the solved price(s). null = target not reachable. */
  solved?: { min: number | null; max: number | null; priceLabel: string };
  /** Text noting the tax assumption, e.g. "Buyer sales tax 0%–10%". */
  rangeNote?: string;
  /** Extra answers shown under the breakdown, e.g. break-even price. */
  extras?: { label: string; note?: string; value: string }[];
}

export function renderResult(lo: Breakdown | null, hi: Breakdown | null, opts: RenderOpts = {}): string {
  let out = '';
  if (opts.solved) {
    const { min, max, priceLabel } = opts.solved;
    if (min === null || max === null) {
      return '<p class="loss" role="status">That target can’t be reached at any price up to $100,000 with these inputs.</p>';
    }
    out += `<p class="solved">${esc(priceLabel)} needed: <strong class="money">${money(min, max)}</strong></p>`;
  }
  if (!lo || !hi) return out;

  // "Your costs" = payout − profit (item cost + label + other), derived from the breakdown.
  const costLo = lo.payout - lo.profit;
  const costHi = hi.payout - hi.profit;
  const worstProfit = Math.min(lo.profit, hi.profit);
  const bestProfit = Math.max(lo.profit, hi.profit);

  out += `<div class="keep">
    <span class="keep-label">You keep</span>
    <strong class="keep-num" data-keep>${money(lo.payout, hi.payout)}</strong>
    <span class="keep-sub">after fees, before your item cost and shipping label</span>
  </div>`;

  if (worstProfit < 0) {
    out += bestProfit < 0
      ? `<p class="loss" role="status">You lose ${money(-lo.profit, -hi.profit)} on this sale.</p>`
      : `<p class="loss" role="status">You could lose up to ${usd(-worstProfit)} on this sale at the highest sales tax.</p>`;
  }

  // Stacked bar of the whole sale (worst case = higher fees when tax is a range).
  const w = lo.totalFees >= hi.totalFees ? lo : hi;
  const wCost = w.payout - w.profit;
  const total = w.profit >= 0 ? w.revenue : w.totalFees + wCost;
  if (total > 0) {
    out += `<div class="bar" role="img" aria-label="${esc(`Of a ${usd(w.revenue)} sale: fees ${usd(w.totalFees)}, costs ${usd(wCost)}, profit ${usd(w.profit)}`)}">
      <span class="seg-fee" style="width:${pctW(w.totalFees, total)}"></span>
      <span class="seg-cost" style="width:${pctW(wCost, total)}"></span>
      ${w.profit > 0 ? `<span class="seg-profit" style="width:${pctW(w.profit, total)}"></span>` : ''}
    </div>
    <ul class="legend">
      <li><span><i class="sw seg-fee"></i>Fees</span><b>${money(lo.totalFees, hi.totalFees)}</b></li>
      <li><span><i class="sw seg-cost"></i>Your costs</span><b>${money(costLo, costHi)}</b></li>
      <li><span><i class="sw seg-profit"></i>Profit</span><b class="${worstProfit < 0 ? 'fee' : ''}">${money(lo.profit, hi.profit)}</b></li>
    </ul>`;
  }

  const labels: string[] = [];
  for (const l of [...lo.lines, ...hi.lines]) if (!labels.includes(l.label)) labels.push(l.label);
  const find = (b: Breakdown, label: string) => b.lines.find((l) => l.label === label);
  const feeRows = labels
    .map((label) => {
      const a = find(lo, label);
      const b = find(hi, label);
      const note = (a ?? b)?.note;
      return `<div><dt>${esc(label)}${note ? `<small>${esc(note)}</small>` : ''}</dt><dd class="fee">−${money(a?.amount ?? 0, b?.amount ?? 0)}</dd></div>`;
    })
    .join('');
  const profitClass = worstProfit < 0 ? 'fee' : 'profit';
  out += `<dl class="lines">
    <div><dt>Buyer pays <small>incl. sales tax</small></dt><dd>${money(lo.buyerTotal, hi.buyerTotal)}</dd></div>
    <div><dt>Your sale <small>item + shipping charged</small></dt><dd>${money(lo.revenue, hi.revenue)}</dd></div>
    ${feeRows}
    <div class="sum"><dt>Total fees</dt><dd class="fee">−${money(lo.totalFees, hi.totalFees)}</dd></div>
    <div class="sum"><dt>Payout</dt><dd class="profit">${money(lo.payout, hi.payout)}</dd></div>
    <div><dt>Your costs</dt><dd>−${money(costLo, costHi)}</dd></div>
    <div class="sum"><dt>Profit</dt><dd class="${profitClass}">${money(lo.profit, hi.profit)}</dd></div>
    <div><dt>Margin</dt><dd>${percent(lo.margin, hi.margin)}</dd></div>
    <div><dt>ROI</dt><dd>${percent(lo.roi, hi.roi)}</dd></div>
  </dl>`;
  if (opts.extras?.length) {
    out += `<dl class="lines extras">${opts.extras.map((e) => `<div><dt>${esc(e.label)}${e.note ? `<small>${esc(e.note)}</small>` : ''}</dt><dd>${esc(e.value)}</dd></div>`).join('')}</dl>`;
  }
  if (opts.rangeNote) out += `<p class="range-note">${esc(opts.rangeNote)}. The bar shows the highest-tax case.</p>`;
  return out;
}
