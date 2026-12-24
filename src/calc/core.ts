// Shared, pure helpers used by every calculator. No platform rates live here.

export interface FeeLine {
  label: string;
  amount: number;
  note?: string;
}

export interface Breakdown {
  /** Item price + shipping charged to the buyer (excludes sales tax). */
  revenue: number;
  /** What the buyer paid in total, including sales tax. */
  buyerTotal: number;
  lines: FeeLine[];
  totalFees: number;
  /** Money the seller receives: revenue - total fees. */
  payout: number;
  /** Payout - item cost - shipping label cost - other costs. */
  profit: number;
  /** Profit / revenue (null when revenue is 0). */
  margin: number | null;
  /** Profit / item cost (null when item cost is 0). */
  roi: number | null;
}

export interface Costs {
  itemCost?: number;
  labelCost?: number;
  otherCosts?: number;
}

/** Round to cents, half away from zero, tolerant of binary float noise. */
export function roundCents(x: number): number {
  const sign = x < 0 ? -1 : 1;
  return (sign * Math.round(Math.abs(x) * 100 + 1e-6)) / 100;
}

/** Bankers rounding to cents: exact half-cents go to the nearest even cent. */
export function roundCentsBankers(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const c = Math.abs(x) * 100;
  const f = Math.floor(c);
  const d = c - f;
  const cents = Math.abs(d - 0.5) < 1e-6 ? (f % 2 === 0 ? f : f + 1) : Math.round(c);
  return (sign * cents) / 100;
}

export interface Tier {
  /** Upper bound of this slice in dollars; null = no upper bound. */
  upTo: number | null;
  rate: number; // fraction, e.g. 0.136
}

/** Apply tiered rates by slicing the amount per tier (never one rate on the whole amount). */
export function tiered(amount: number, tiers: Tier[]): number {
  let fee = 0;
  let lower = 0;
  for (const t of tiers) {
    if (amount <= lower) break;
    const upper = t.upTo === null ? amount : Math.min(amount, t.upTo);
    if (upper > lower) fee += (upper - lower) * t.rate;
    if (t.upTo === null) break;
    lower = t.upTo;
  }
  return fee;
}

/**
 * Build the final breakdown. Fee amounts are passed unrounded; each line is rounded
 * to cents only here, at the end, and totals are sums of the rounded lines so the
 * breakdown always adds up exactly.
 */
export function finalize(
  revenue: number,
  salesTax: number,
  rawLines: FeeLine[],
  costs: Costs = {},
  round: (x: number) => number = roundCents,
): Breakdown {
  const lines = rawLines
    .map((l) => ({ ...l, amount: round(l.amount) }))
    .filter((l) => l.amount !== 0 || l.note);
  const rev = roundCents(revenue);
  const totalFees = roundCents(lines.reduce((s, l) => s + l.amount, 0));
  const payout = roundCents(rev - totalFees);
  const itemCost = costs.itemCost ?? 0;
  const spent = itemCost + (costs.labelCost ?? 0) + (costs.otherCosts ?? 0);
  const profit = roundCents(payout - spent);
  return {
    revenue: rev,
    buyerTotal: roundCents(revenue + salesTax),
    lines,
    totalFees,
    payout,
    profit,
    margin: rev > 0 ? profit / rev : null,
    roi: itemCost > 0 ? profit / itemCost : null,
  };
}

export type Metric = 'payout' | 'profit';

/**
 * Reverse mode: lowest price (to the cent) whose breakdown reaches `target` for `metric`.
 * Fee structures can be non-monotonic at thresholds (e.g. a flat fee switching to a %),
 * so the search runs separately inside each segment between `breakpoints`, where the
 * result is monotonic, and the lowest qualifying price across segments wins.
 * Returns null when no price up to `maxPrice` reaches the target.
 */
export function solvePrice(
  fn: (price: number) => Breakdown,
  target: number,
  metric: Metric,
  breakpoints: number[] = [],
  maxPrice = 100000,
): number | null {
  const edges = [0, ...breakpoints.filter((b) => b > 0 && b < maxPrice).sort((a, b) => a - b), maxPrice];
  const ok = (cents: number) => fn(cents / 100)[metric] >= target - 1e-9;
  for (let i = 0; i < edges.length - 1; i++) {
    let lo = Math.round(edges[i] * 100);
    // segment covers [edge_i, edge_{i+1}) except the last which includes maxPrice
    let hi = Math.round(edges[i + 1] * 100) - (i < edges.length - 2 ? 1 : 0);
    if (lo > hi || !ok(hi)) continue;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (ok(mid)) hi = mid;
      else lo = mid + 1;
    }
    return lo / 100;
  }
  return null;
}

export function pct(rate: number): string {
  return `${+(rate * 100).toFixed(4)}%`;
}

export function usd(x: number): string {
  const sign = x < 0 ? '-' : '';
  return `${sign}$${Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
