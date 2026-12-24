// Build-time helpers for calculator pages.
import type { Breakdown } from '../calc/core';
import { renderResult, type RenderOpts } from '../client/render';
import { DEFAULT_TAX_RANGE } from '../site.config';

/** Initial (no-JS) result HTML for the default inputs, over the default tax range when used. */
export function initialHtml(compute: (taxRate: number) => Breakdown, taxRange: boolean, extras?: (rates: [number, number]) => RenderOpts['extras']): string {
  if (!taxRange) {
    const b = compute(0);
    return renderResult(b, b, { extras: extras?.([0, 0]) });
  }
  const { min, max } = DEFAULT_TAX_RANGE;
  return renderResult(compute(min / 100), compute(max / 100), { rangeNote: `Buyer sales tax assumed ${min}%–${max}%`, extras: extras?.([min / 100, max / 100]) });
}
