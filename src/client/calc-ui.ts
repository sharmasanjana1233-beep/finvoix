// Browser glue: reads the form, calls the pure calc function, renders the result.
// No framework; the calc functions are the same modules the tests cover.
import { solvePrice, type Breakdown, type Metric } from '../calc/core';
import { renderResult, type RenderOpts } from './render';

export type Values = Record<string, number | string | boolean>;

export interface CalcConfig {
  /** Compute a breakdown for the given values. `taxRate` (fraction) is injected by the UI. */
  compute: (v: Values) => Breakdown;
  /** Name of the field solved for in reverse mode (usually "price"). */
  priceField?: string;
  priceLabel?: string;
  /** Thresholds where fees jump, so reverse search stays exact. */
  breakpoints?: (v: Values) => number[];
  /** Extra answers under the breakdown (forward mode), for the lowest and highest tax rate. */
  extras?: (v: Values, rates: [number, number]) => RenderOpts['extras'];
}

function read(form: HTMLFormElement): Values {
  const v: Values = {};
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name) continue;
    if (el.type === 'checkbox') v[el.name] = el.checked;
    else if (el.type === 'radio') { if (el.checked) v[el.name] = el.value; }
    else if (el.type === 'number') v[el.name] = Math.max(0, parseFloat(el.value) || 0);
    else v[el.name] = el.value;
  }
  return v;
}

/** Fill the form from a shared link (#s=1&price=50...). The values stay after "#", so they never reach the server. */
function applySharedLink(form: HTMLFormElement, id: string) {
  const p = new URLSearchParams(location.hash.slice(1));
  if (p.get('s') !== id) return;
  for (const [name, value] of p) {
    const el = name === 's' ? null : form.elements.namedItem(name);
    if (!el) continue;
    if (el instanceof RadioNodeList) el.value = value;
    else if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = value === '1';
    else (el as HTMLInputElement | HTMLSelectElement).value = value;
  }
  // Remove the numbers from the address bar before any analytics script can read them.
  history.replaceState(null, '', location.pathname + location.search);
}

function sharedLink(form: HTMLFormElement, id: string): string {
  const p = new URLSearchParams({ s: id });
  for (const [name, value] of Object.entries(read(form))) p.set(name, typeof value === 'boolean' ? (value ? '1' : '0') : String(value));
  return `${location.origin}${location.pathname}#${p}`;
}

function mountCopyLink(root: HTMLElement, form: HTMLFormElement, id: string) {
  const btn = root.querySelector<HTMLButtonElement>('[data-copy-link]');
  const status = root.querySelector<HTMLElement>('[data-copy-status]');
  if (!btn || !status) return;
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    const url = sharedLink(form, id);
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied. Anyone who opens it sees these numbers.';
    } catch {
      status.textContent = url;
    }
  });
}

export function mountCalculator(id: string, cfg: CalcConfig) {
  const root = document.getElementById(id);
  if (!root) return;
  const form = root.querySelector('form') as HTMLFormElement;
  const out = root.querySelector('.result') as HTMLElement;
  const priceField = cfg.priceField ?? 'price';

  const run = () => {
    const v = read(form);
    const mode = (v.mode as string) || 'forward';
    root.dataset.mode = mode;
    const hasRange = 'taxMin' in v;
    const rates = hasRange
      ? [Number(v.taxMin) / 100, Number(Math.max(Number(v.taxMin), Number(v.taxMax))) / 100]
      : [Number(v.taxRate ?? 0) / 100, Number(v.taxRate ?? 0) / 100];
    const rangeNote = hasRange ? `Buyer sales tax assumed ${v.taxMin}%–${Math.max(Number(v.taxMin), Number(v.taxMax))}%` : undefined;
    const at = (rate: number, price?: number) =>
      cfg.compute({ ...v, taxRate: rate, ...(price !== undefined ? { [priceField]: price } : {}) });

    if (mode === 'reverse') {
      const metric = (v.targetMetric as Metric) || 'profit';
      const target = Number(v.target) || 0;
      const bps = (rate: number) => (cfg.breakpoints ? cfg.breakpoints({ ...v, taxRate: rate }) : []);
      // Higher tax raises fees, so the max-tax case needs the higher price.
      const pMin = solvePrice((p) => at(rates[0], p), target, metric, bps(rates[0]));
      const pMax = solvePrice((p) => at(rates[1], p), target, metric, bps(rates[1]));
      out.innerHTML = renderResult(
        pMin === null ? null : at(rates[0], pMin),
        pMax === null ? null : at(rates[1], pMax),
        { solved: { min: pMin, max: pMax, priceLabel: cfg.priceLabel ?? 'Sale price' }, rangeNote },
      );
    } else {
      out.innerHTML = renderResult(at(rates[0]), at(rates[1]), { rangeNote, extras: cfg.extras?.(v, [rates[0], rates[1]]) });
    }
  };
  applySharedLink(form, id);
  mountCopyLink(root, form, id);
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  run();
}
