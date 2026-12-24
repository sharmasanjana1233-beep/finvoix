// TCGplayer US marketplace seller fees (Level 1–4) — DATA ONLY. Source and every rule: docs/fee-sources.md
export const checkedOn = '2026-12-07'; // re-checked fees page (log ends 6/17/26) + examples ($9.20); unchanged
export const sourceUrl = 'https://help.tcgplayer.com/hc/en-us/articles/201357836-TCGplayer-Fees';
export const examplesSourceUrl = 'https://help.tcgplayer.com/hc/en-us/articles/360047732673-Fee-Calculation-Examples';
export const capSourceUrl = 'https://help.tcgplayer.com/hc/en-us/articles/37531606328727-Marketplace-Fee-Cap-Increase-FAQ';

export const TCGPLAYER_FEES = {
  checkedOn,
  sourceUrl,
  commissionRate: 0.1075, // Level 1–4 sellers, on item price
  commissionCapPerItem: 75, // per product sold, item portion only
  shippingCommissionRate: 0.1075, // on shipping, no cap
  transaction: { rate: 0.025, fixed: 0.3 }, // US orders: on items + shipping + tax
  internationalTransaction: { rate: 0.035, fixed: 0.3 },
  rounding: 'bankers' as const,
};
export type TcgplayerFees = typeof TCGPLAYER_FEES;
