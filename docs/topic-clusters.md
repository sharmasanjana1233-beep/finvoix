# Topic clusters (keyword → page map)

Source: the owner's keyword research notes (2026-12-08). Volumes and difficulty come from those notes and have not been re-checked here.
Rule (CLAUDE.md): one useful page per real search intent. Keywords with the same intent go on the same page, so pages don't compete with each other.

---

## Cluster 1: eBay fees
**Hub:** `/ebay-fee-calculator/`

| Keyword | Volume | Diff. | Intent | Page | Action |
|---|---|---|---|---|---|
| ebay fee calculator | 40,500 | 5 | Calculate eBay fees | Hub | Primary keyword: title, H1, intro |
| ebay calculator fee | 4,400 | 0 | Same as "ebay fee calculator" (word-order variant) | Hub | No separate page (it would compete with the hub). Covered by the hub title, H1 and "calculate your eBay fees" wording. Don't force the awkward exact phrase into the copy |
| ebay fee calculator 2026 | 720–880 | 29 | Same, current year | Hub | Year in the title (`TITLE_YEAR`) |
| US ebay fee calculator / ebay fee calculator us | 3.6K | — | Same, US rules | Hub | Say "US sellers" in copy and FAQ |
| ebay selling fees calculator | — | — | Same | Hub | Use "selling fees" in headings |
| calculate ebay fees | — | — | Same (how-to) | Hub | "How eBay calculates its selling fees" section |
| ebay profit calculator | 5,400 | 8 | Profit after costs | Hub | New "profit & payout" section; the calculator already shows profit, margin and ROI |
| ebay payout calculator | 720 | 31 | What lands in your account | Hub | "You keep" figure, plus the profit & payout section |
| autods ebay fee calculator | — | — | A competitor's brand | **Not targeted** | Never target competitor brands |

**Spokes** (each links back to the hub, and the hub links to them):
- `/guides/ebay-fees-by-price/`: "eBay fees on $X" questions.
- `/guides/ebay-1099-k/`: eBay tax forms.
- `/max-buy-price-calculator/`: "how much should I pay to resell on eBay".
- `/guides/platform-fee-comparison/`: eBay vs other platforms.

**Possible future spoke** (only if research shows a separate search intent): "Is an eBay Store worth it?" The verified break-even table is on the hub for now.

## Cluster 2: Etsy fees
**Hub:** `/etsy-fee-calculator/`

| Keyword / question | Volume | Intent | Page | Action |
|---|---|---|---|---|
| etsy fee calculator | 2,400 | Calculate Etsy fees | Hub | Primary keyword |
| etsy fees / etsy fee calculator 2026 / best etsy calculator / etsy calculator for sellers | — | Same | Hub | Covered by title, intro and tables |
| etsy profit calculator | — | Profit after costs | Hub | New "profit" section; the calculator shows profit, margin and ROI |
| How much does Etsy take in fees? (PAA) | — | Question | Hub FAQ | Answer with the $100 example |
| Does Etsy take 20%? (PAA) | — | Question | Hub FAQ | Only with Offsite Ads (about 22–25% on $100); otherwise under 10% from $100 up |
| How much are Etsy fees per month? (PAA) | — | Question | Hub FAQ | No required monthly fee; Etsy Plus $10/month and Pattern $15/month are optional |
| What is the $20 fee on Etsy? (PAA) | — | Question | Hub FAQ | Etsy's policy mentions a possible one-time shop set-up fee shown during sign-up. It gives **no fixed amount**, so the FAQ doesn't claim $20 |
| etsy fee calculator for digital products | — | Digital downloads (no shipping) | Hub | New section plus a "digital download" preset. Same fees, no shipping, so no separate page |
| etsy fees calculator Excel | — | Wants a spreadsheet | — | **Idea:** a downloadable CSV/Excel template. Not built yet |
| etsy fee calculator UK / Canada; UK per-listing fee; UK fees 2026 | — | Non-US rules (VAT, GBP/CAD, different processing rates) | — | **Not targeted.** On 2026-12-08 the owner decided the site stays US-only. Etsy UK rules read that day, for reference only and not used: processing 4% + £0.20 (excl. VAT), Regulatory Operating Fee 0.48% of item + shipping + gift wrap, and VAT charged on seller fees unless a VAT ID is added |

**Spokes:** `/guides/platform-fee-comparison/`, `/max-buy-price-calculator/`, `/guides/are-selling-fees-tax-deductible/`.

## Cluster 3: Venmo fees
**Hub:** `/venmo-fee-calculator/`. Keywords are from the owner's notes (2026-12-09).

| Keyword / question | Intent | Page | Action |
|---|---|---|---|
| venmo fee calculator (~18K per notes) / venmo fees / venmo fee calculator goods & services | Calculate Venmo fees | Hub | Title, H1, intro |
| How much will Venmo charge for $1,000? / for $400? (PAA) | Question | Hub FAQ | Answered for both receiving (G&S, business) and sending (card), using the calculator |
| Does Venmo charge a 3% fee? (PAA) | Question | Hub FAQ | 3% is only for sending by credit card; sellers pay 2.99% |
| Does Venmo charge a fee to send $2,000? (PAA) | Sending | Hub FAQ + **new "Venmo fees to send money" section** | Free from balance/bank/debit; $60 by credit card. Uses the new `venmoSendFee()` function (8 tests) |
| venmo fees to send money (PASF) | Sending | Hub section | Same section |
| venmo fees to cash out (PASF) | Cash out | Hub section, renamed "Venmo fees to cash out: Instant Transfer", + FAQ | |
| Why is Venmo charging me a fee to receive money? (PASF) | Question | Hub FAQ | Goods & services or business profile payments carry a fee; friends payments are free |
| How much does Venmo charge for an instant transfer of $4,000? (PASF) | Question | Hub FAQ | $25 (the cap) |

## Cluster 4: Whatnot fees
**Hub:** `/whatnot-fee-calculator/`. Keywords are from the owner's notes (2026-12-09).

| Keyword / question | Intent | Page | Action |
|---|---|---|---|
| whatnot fee calculator / whatnot seller fee calculator / 2026 / for cards | Calculate Whatnot fees | Hub | Title, H1, intro |
| whatnot profit calculator | Profit | Hub | **New "Whatnot profit" section** |
| whatnot fees for sports cards | Category | Hub FAQ | Sports 8% → 6.5%, plus the high-value promotion note |
| whatnot fees chart | Rate card | Hub | Rate card table captioned "Whatnot fees chart" |
| whatnot fees vs ebay (PASF) | Comparison | Hub section **"Whatnot fees vs eBay fees on the same card"** + link to the comparison guide | Generated from both tested calculators |
| How much does Whatnot charge sellers? / Is it expensive to sell on Whatnot? (PAA) | Question | Hub FAQ | |
| How to get reduced Whatnot fees? (PAA) | How-to | Hub section **"How to get lower Whatnot fees"** + FAQ | Only Whatnot's documented ways; warns that miscategorising counts as fee avoidance |
| whatnot fee calculator canada | Non-US | **Not targeted** | The site is US-only (owner decision 2026-12-08) |
| whatnot fees for buyers | Buyer fees | **Not targeted yet** | No verified official source on buyer fees |
| whatnot fee calculator app / reddit | Navigational / forum | **Not targeted** | We can't serve these intents with a page |

---

## Cross-links (hub ↔ spokes)
- Each hub lists 3–5 spokes under "Related calculators and guides", and each spoke links back to its hub in its body text.
- **eBay ↔ Etsy:** linked through the comparison guide and the related lists.
