# Fee sources

## eBay 1099-K, read 2026-12-16 (web-fetch agent)
| Rule | Value | Source |
|---|---|---|
| Gross amount | "does not include any adjustments, for example, credits, discounts, fees, refunds", so these are **not subtracted** | https://www.ebay.com/help/selling/fees-credits-invoices/taxpayer-identification-1099k-forms?id=4794 |
| Left out of the gross | Sales tax and canceled transactions | same page |
| Same rule at the IRS | Gross is "without regard to any adjustments" for credits, discounts, fees, refunds, shipping amounts | https://www.irs.gov/instructions/i1099k (Box 1a) |
| Which year | When eBay processes the gross funds, not when the seller receives them | eBay id=4794 |
| Several accounts, one tax ID | Combined for the threshold; a form for each account | eBay id=4794 |
| Detailed report | Seller Hub: Payments, Taxes, 1099-K details, Generate. My eBay: Payments, Payment reports and taxes, Form 1099-K, Request 1099-K detailed report | eBay id=4794 and https://www.ebay.com/help/selling/fees-credits-invoices/reconciling-ebay-sales-transactions?id=4847 |
| Threshold | Over $20,000 and over 200 transactions (tax years 2025 and 2026) | eBay id=4794, eBay Seller Center FAQ, IRS instructions |
| Lower-threshold states eBay lists (tax year 2025) | AR, DC, IL, MD, MA, MT, NJ, RI, VT, VA. Amounts NOT STATED. 2026 list NOT STATED. | https://www.ebay.com/sellercenter/resources/changes-to-ebay-and-your-1099-k |
| Fees and refunds on the return | "These items are not taxable income. You can deduct them from the gross amount." | https://www.irs.gov/businesses/what-to-do-with-form-1099-k (Nov 23, 2026) |

## eBay final value fee rules, read 2026-12-15 (web-fetch agent)
All non-Store rates in `src/fees/ebay.ts` that the page lists for most categories, books, cards, jewelry, watches, bags, athletic shoes and guitars match. Store page (id=4809) not re-read.

| Rule | Value | Source |
|---|---|---|
| Order definition | Items bought by the same buyer at checkout with the same shipping method | https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822 |
| Shipping used in the fee base | 1-day or international option plus a cheaper/free domestic one: cheapest domestic option offered. Only 1-day or international: the service the buyer chooses. | same page |
| Selling outside eBay | Final value fee can be charged even if the item doesn't sell | same page |
| Top Rated Plus discount | 10% off final value fees, not the per-order part. Needs Top Rated status, same/1-business-day handling, 30-day+ free returns (category exceptions), US residence. Modelled as a tick box since 2026-12-16. | https://www.ebay.com/help/policies/selling-policies/seller-standards-policy?id=4347 |
| Below Standard surcharge | Additional 6% on final value fees the following calendar month; 7% after 4+ consecutive months | same policy page |
| "Very High" not-as-described surcharge | Additional 5% in those categories; 6% after 4+ months. If both apply, Below Standard only. | same policy page |
| When charged | At the time of the sale, from the buyer's payment | https://www.ebay.com/help/selling/fees-credits-invoices/fees-selling-costs-charged?id=5297 |

## Re-check log 2026-12-07 (Mercari, TCGplayer, PayPal, Square)
All read in the built-in browser.
- **Mercari:** https://www.mercari.com/us/help_center/article/169/ ("Updated 10/23/2026"). Unchanged: 10% selling fee on item + buyer-paid shipping, no payment processing fee, Instant Pay $3 flat (up to $600/month, once per day), direct deposit free.
- **TCGplayer:** fees page (change log ends "6/17/26") and examples page (ends "6/18/26").
  - Unchanged: 10.75% capped at $75 per product; shipping commission with no cap; 2.5% × (items + shipping + tax) + $0.30; international 3.5% + $0.30; bankers rounding.
  - The worked example still totals $9.20.
  - The Pro cap conflict remains, so Pro is still not modelled.
- **PayPal:** merchant fees page ("Last Updated: November 4, 2026"; the PDF is us-merchant-fees-04-november-2026). Unchanged:
  - Checkout 3.49% + fixed fee; goods & services 2.99%; cards 2.99% + fixed fee; Pay Later 4.99% + fixed fee; QR 2.29% + $0.09
  - Advanced cards 2.89% + $0.29; card present 2.29% + $0.09; manual 3.49% + $0.09; micropayments 4.99% + $0.09
  - Pay by Bank 1% capped at $10; international +1.50%
  - USD fixed fee $0.49; instant transfer 1.50%, minimum $0.50
- **Square:** the pricing page now shows only tap/dip/swipe and online rates per plan, unchanged (2.6/2.5/2.4% + 15¢; 3.3/2.9/2.9% + 30¢).
  - The detailed table moved to https://squareup.com/us/en/payments/our-fees, linked from the pricing page as "Learn more about our fees". Unchanged there: manual/card on file 3.5% + 15¢; ACH via invoice 1% with a $1 minimum (Free: no cap; Plus/Premium: $10 cap).
  - Also listed there: API 2.9% + 30¢, Afterpay 6% + 30¢, EBT 1.8% + 5¢, Bitcoin 0% until 2027.
  - **International-card +1.5%: NO LONGER PUBLISHED** on either page. It was removed from the calculator and is marked NOT VERIFIED.
- **Max buy price:** no fee data of its own; all six platforms it uses were re-checked on 6–7 Dec 2026.
- **Stripe:** https://stripe.com/pricing, served en-US with no INR; it did not redirect to India this time. Unchanged:
  - domestic cards 2.9% + 30¢; +0.5% manually entered; +1.5% international; +1% currency conversion
  - ACH Direct Debit 0.8% with a $5.00 cap
  - Terminal 2.7% + 5¢, +1.5% international, +$0.10 per authorization for Tap to Pay
  - Instant Payouts "1.5% of Instant Payouts volume, Minimum fee of 50¢" (in a collapsed panel; "Pricing differs for Connect users")
  - dispute received, countered and appealed fees $15.00 each

Every rate used in `src/fees/` must appear here with its value, the official URL and the date it was checked.
Only official platform pages are allowed (CLAUDE.md, "Fee data rules").

---

## eBay (US): VERIFIED, checked 2026-12-01, re-checked 2026-12-06

**Re-check 2026-12-06:** id=4822 and id=4809 were fetched again (HTTP 200; no effective date shown).
- **All modelled rates unchanged:** every non-Store row; Store rows most, books, cards, coins, electronics, computers/consoles, guitars, watches, heavy equipment, NFT, bags, jewelry and sneakers; the per-order fee $0.30/$0.40 at $10; the fee base; international 1.65%; surcharges 6%/7% and 5%/6%.
- **Store worked examples on id=4809, added as tests:**
  - Basic Store handbag, total $424 incl. 6% tax: 13% × $424 + $0.40 = **$55.52**.
  - Starter Store ski jacket, total $68.90: 13.6% × $68.90 + $0.40 = **$9.77**.
- **Labels clarified (no rate change):**
  - On the Store table, video game accessories and games are 12.7%, so the 9.35% row now says "video game hardware".
  - The 7.35% computer row lists exactly what eBay names.
- **Store rates now visible but still not modelled:**
  - Stamps 9.7% to $2,500.
  - Musical Instruments: most 10.35%; DJ and Pro Audio 9.35%.
  - Motors parts 11.5% to $1,000; tires and wheels 9.5%; apparel 12.7%; in-car tech 9.35% (tiers at $1,000).
  - Bullion 7.5% (≤ $1,500) / 5% (to $10,000) / 4.5% (over $10,000), whole amount.
  - Vinyl 12.7%.
  - Cameras, phone, computer, electronics and video-game accessories 12.7%.
  - Dolls & Bears, Entertainment Memorabilia, Health & Beauty, Home & Garden, Pottery & Glass, Specialty Services and Sporting Goods are listed with no separate rate. They are probably "All other categories" 12.7%, but this is not stated.

**Whole-amount rows (bags, jewelry, athletic shoes):** verified 2026-12-01 by a second read of id=4822.
- These rows say "if total amount of the sale is $X or less / over $X, calculated per item".
- The sliced rows say "on the portion of the sale over".
- The page uses the two wordings for different rules, so the whole-amount rows are one rate on the whole sale.

**Official worked examples on id=4822, now used as tests:**
- **Smartphone:** $400, free shipping, 6% tax, total $424. "(13.6% of $424, + $0.40)" = **$58.06**, plus a $0.35 insertion fee that is not modelled.
- **Trading card:** $9,500, free shipping, 6% tax, total $10,070. "(13.25% of $7,500, + 2.35% of $2,570, + $0.40)" = **$1,054.55**.
- Both examples confirm that sales tax is in the fee base.

**Sources**
- Non-Store: https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822
- Store: https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees?id=4809
- Promoted Listings: https://www.ebay.com/help/selling/listings/listing-tips/promoted-listings?id=4164

**How the pages were read**
- The pages were read through an automated fetcher that summarises text. The built-in browser was refused access to ebay.com.
- No page shows an effective or last-updated date, so `checkedOn` is the fetch date.

**Non-Store final value fee.** Every rate is "calculated per item". Each row is either sliced ("up to $X … on the portion over") or a whole-amount switch ("if total is $X or less / if over $X").

| Category | Rule | Type |
|---|---|---|
| Most categories (incl. Motors Parts & Accessories) | 13.6% up to $7,500, then 2.35% on the portion over | sliced |
| Books & Magazines; Movies & TV; Music (except Vinyl) | 15.3% up to $7,500, then 2.35% | sliced |
| Coins & Paper Money (except Bullion) | 13.25% up to $7,500, then 2.35% | sliced |
| Comic Books & Memorabilia, Non-Sport Trading Cards, Sports Trading Cards, Collectible Card Games | 13.25% up to $7,500, then 2.35% | sliced |
| Guitars & Basses | 6.7% up to $7,500, then 2.35% | sliced |
| Watches, Parts & Accessories | 15% up to $1,000, then 6.5% from $1,000 to $7,500, then 3% over $7,500 | sliced |
| Heavy Equipment / Printing Presses / Food Trucks | 3% up to $15,000, then 0.5% | sliced |
| NFT categories | 5% | flat |
| Women's Bags & Handbags | 15% if total is $2,000 or less; 9% if over | whole-amount (verified) |
| Jewelry & Watches (except Watches, Parts & Acc.) | 15% if total is $5,000 or less; 9% if over | whole-amount (verified) |
| Men's and Women's Athletic Shoes | 8% if total is $150 or more, with no per-order fee; 13.6% if under $150 | whole-amount (verified) |
| Bullion | 13.6% if $7,500 or less; 7% if over | not modelled |

**Store final value fee (Basic, Premium, Anchor, Enterprise)**
- Starter Store uses the same table as non-Store.

| Category | Rule |
|---|---|
| Most categories | 12.7% up to $2,500, then 2.35% |
| Books & Magazines; Movies & TV; Music | 15.3% up to $2,500, then 2.35% |
| Most of Cameras, Cell Phones, Consumer Electronics, Video Games | 9.35% up to $2,500, then 2.35% |
| Computers: desktops, laptops, tablets, components | 7.35% up to $2,500, then 2.35% |
| Video game consoles | 7.35% up to $2,500, then 2.35% |
| Non-Sport Trading Cards, Comic Books, Sports Trading Cards, Collectible Card Games | 12.35% up to $2,500, then 2.35% |
| Coins & Paper Money | 9% up to $4,000, then 2.35% |
| Guitars & Basses | 6.7% up to $2,500, then 2.35% |
| Women's Bags | 13% if ≤ $2,000; 7% if over (whole-amount, NOT VERIFIED) |
| Jewelry (except Watches) | 13% if ≤ $5,000; 7% if over (whole-amount, NOT VERIFIED) |
| Athletic Shoes | 7% if ≥ $150 with no per-order fee; 12.7% if under (whole-amount, NOT VERIFIED) |
| Watches, Parts & Accessories | 12.5% up to $1,000, then 4% up to $5,000, then 3% over |
| NFT | 5% |

**Store categories left out**
- The rates for these did not come through clearly, so they are not modelled:
  - Dolls & Bears, Entertainment Memorabilia, Health & Beauty, Home & Garden, Pottery & Glass, Sporting Goods, Specialty Services
  - Stamps, Musical Instruments (other than guitars) and Motors
- These map to "Most categories" only if your screenshots confirm it.

**Other rules**

| Rule | Value |
|---|---|
| Per-order fee | $0.30 if the order total is $10.00 or less; $0.40 if over $10.00. None for athletic shoes at $150 or more. |
| Fee base ("total amount of the sale") | Item price + handling + shipping charged to buyer + sales tax + other applicable fees |
| International fee | 1.65% of the total amount of the sale. Applies to buyers outside the US when eBay International Shipping is not used. |
| Below Standard surcharge | +6% on final value fees (+7% after 4+ consecutive months). Not modelled in v1. |
| Very High "item not as described" surcharge | +5% on FVF (+6%). Not modelled. If both apply, only Below Standard is charged. |
| Promoted Listings General (cost per sale) | Ad rate (2%–100%) × total sale amount, "including item price, shipping, taxes and any other applicable fees". Charged only if the item sells within 30 days of a click on the ad. |
| Per-item FVF maximum | None stated |

**Added 2026-12-11 (for FAQ answers, read by automated fetcher)**

| Rule | Value | Source |
|---|---|---|
| Insertion fees | Up to 250 zero-insertion-fee listings a month, more with an eBay Store. After that, $0.35 per listing in most categories. Not part of the per-sale calculator. | https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822 |
| Listing format | One final value fee per category. The page lists no separate rates for auction vs Buy It Now (not stated in those words). | same page |
| Business vs private seller | No distinction on the US page. NOT VERIFIED either way, so not claimed. | same page |
| Full refund for a buyer reason (changed mind, "Send refund") | Final value fee credited, and the per-order fee credited (can take up to 10 days) | https://www.ebay.com/help/selling/fees-credits-invoices/fee-credits?id=4128 |
| Full refund for a seller-fault reason (not as described, damaged, wrong item, not received, accepted payment dispute) | Final value fee credited; per-order fee **not** credited | same page |
| Cancellation | Per-order fee credited if the buyer asked to cancel or the address had a problem; not credited if out of stock or damaged | same page |
| Partial refund | Credited proportionally | same page |
| No credit | Refund made outside eBay (e.g. via PayPal), or eBay stepped in and closed the case with a refund | same page |

**To confirm with your seller-account fee previews**
1. Whether the whole-amount rows above apply one rate to the whole sale.
2. The missing store category rates.

---

## Venmo (US): VERIFIED, checked 2026-12-01, re-checked 2026-12-07

**Re-check 2026-12-07:** read in the built-in browser at https://venmo.com/resources/our-fees. The page still shows no last-updated date.
- **Unchanged:**
  - goods & services 2.99%
  - business profile 1.9% + $0.10
  - Tap to Pay 2.29% + $0.09
  - personal payments $0
  - Instant Transfer 1.75% (min $0.25, max $25)
  - standard transfer $0
  - credit-card send 3.00%
- **Also on the page, not modelled:**
  - charity profile 1.9% + $0.10
  - non-US PayPal send 5% (min $0.99, max $4.99), +3% if funded by credit card
  - cash-a-check 2% / 5% (min $6)
  - add cash at stores $3.74
  - currency conversion spread 4%

**Source:** https://venmo.com/resources/our-fees/, read in full in a browser. The fee schedule shows no last-updated date.

| Rule | Value |
|---|---|
| Goods & services payment received (personal account) | 2.99%, no fixed fee shown |
| Business profile payment received | 1.9% + $0.10 (except Tap to Pay) |
| Tap to Pay (business profile) | 2.29% + $0.09 |
| Instant Transfer | 1.75%, minimum $0.25, maximum $25 |
| Standard transfer | $0 |
| Sending funded by credit card | 3.00% |
| Sending from balance, debit card or bank | $0 |
| Charity profile | 1.9% + $0.10 |
| Refund by a seller (read 2026-12-16) | No fee to refund, "but the fees you originally paid as the seller are not returned." https://venmo.com/legal/us-user-agreement (effective Aug 24, 2026) |
| Payments for sales (read 2026-12-16) | Only through a business profile, or a payment the **sender** marks as goods and services. Otherwise prohibited on personal accounts. Same page. |
| Purchase protection | Excludes "payments marked as between friends". Same page. |
| Personal limits, verified (read 2026-12-16) | Up to $60,000 a week in payments; bank transfers up to $5,000 each and $19,999.99 a week. Unverified: $299.99 a week in payments. https://help.venmo.com/hc/en-us/articles/221010968 |
| 1099-K | Venmo's agreement still mentions $600; the IRS states over $20,000 and over 200 transactions. Use the IRS rule. |

### PayPal re-check, 2026-12-17 (US English pages, built-in browser)

Merchant page "Last Updated: November 4, 2026", consumer page "May 19, 2026". All modelled rates unchanged. Added or corrected:

| Rule | Value |
|---|---|
| International +1.50% | "All Commercial Transactions". QR code transactions are in that commercial table, so the add-on applies to QR. **Corrected in the calculator.** |
| Donations | 2.89% + $0.49; international +1.50% |
| Confirmed charities | 1.99% + $0.49, needs PayPal approval; international +1.50% |
| Friends and family, US | Balance, bank or PayPal Debit Card: no fee. Cards: 2.90% + $0.30 |
| Friends and family, abroad | Adds 5.00%, minimum $0.99, maximum $4.99 |
| Personal instant transfer | 1.75%, $0.25 to $25. Business: 1.50%, minimum $0.50 |
| Currency conversion spread | 4.00% when paying in a currency other than the listed one, or sending so the recipient gets another currency; 3.00% for all others; "or such other amount as may be disclosed" |
| E-check fee cap | $300 (not modelled) |
| Dispute fee / chargeback fee | $15 standard, $30 high volume / $20 (not modelled) |
| Micropayments | Seller must apply for this pricing |

## PayPal (US): VERIFIED, checked 2026-12-01

**Merchant fees:** https://www.paypal.com/us/business/paypal-business-fees ("Last Updated: November 4, 2026")

| Rule | Value |
|---|---|
| PayPal Checkout / Guest Checkout / Pay with Venmo / All other commercial | 3.49% + fixed fee |
| Send/Receive Money for Goods and Services | 2.99%, no fixed fee shown |
| Standard Credit and Debit Card Payments | 2.99% + fixed fee |
| Pay Later | 4.99% + fixed fee |
| QR code transactions | 2.29% + $0.09. No tiers on the current page. |
| Fixed fee, USD (commercial and invoicing) | $0.49 |
| International commercial transactions | +1.50% |
| Invoicing | Same rates as Checkout / cards / Pay Later. Pay by Bank is 1% capped at $10. |
| Advanced Credit and Debit Card Payments | 2.89% + $0.29 |
| Card present (PayPal POS) | 2.29% + $0.09; manual card entry 3.49% + $0.09 |
| Micropayments | 4.99% + $0.09 |
| Business instant transfer | 1.50%, minimum $0.50, no maximum listed |
| Refunds | Fees originally paid are not returned |
| International add-on scope (re-checked 2026-12-11) | "All Commercial Transactions 1.50%". Goods and Services is listed in the commercial transactions table, so it applies. |
| Business account standard withdrawal (re-checked 2026-12-11) | No fee to a linked bank account or eligible debit card (when no currency conversion is involved). Instant: 1.50%, with a minimum. |
| Chargebacks and disputes | The page has separate Chargeback Fees and Dispute Fees sections. They are not modelled, so we don't claim to list "every" rate. |

**Consumer fees:** https://www.paypal.com/us/digital-wallet/paypal-consumer-fees ("Last Updated: May 19, 2026")

| Rule | Value |
|---|---|
| Friends and family send from PayPal balance or bank account | No fee (re-checked 2026-12-11) |
| Receiving personal transactions | No fee when no currency conversion is involved (re-checked 2026-12-11) |
| Buying with PayPal (purchase or other commercial transaction) | Free for the buyer unless a currency conversion is involved (re-checked 2026-12-11) |
| Friends and family send funded by card | 2.90% + $0.30 |
| Personal instant transfer | 1.75%, minimum $0.25, maximum $25 |
| Standard withdrawal | No fee (no currency conversion) |

## Cash App (US): NOT VERIFIED, checked 2026-12-01

Every official cash.app fee page was unreachable:
- 6510-cash-app-for-business-fees, cash-out speed options, cashappterms and cardfees returned HTTP 403.
- In a browser they showed "Cash App is not available in your region" (geo-blocked).
- Search snippets gave conflicting instant-deposit figures, so none were used.

The calculator was skipped.

---

## TCGplayer (US marketplace): VERIFIED for Level 1–4 sellers, checked 2026-12-01

**Sources** (read in a browser; automated fetch returned 403)
- Fees: https://help.tcgplayer.com/hc/en-us/articles/201357836-TCGplayer-Fees (change log includes "6/17/26")
- Worked examples: https://help.tcgplayer.com/hc/en-us/articles/360047732673-Fee-Calculation-Examples
- Cap FAQ: https://help.tcgplayer.com/hc/en-us/articles/37531606328727-Marketplace-Fee-Cap-Increase-FAQ

| Rule | Value |
|---|---|
| Marketplace commission (Level 1–4) | 10.75% of item price, capped at $75 per product sold. The cap is per item, not per order. |
| Commission on shipping | 10.75% of shipping, no cap |
| Transaction fee (US, non-Direct) | 2.5% × (items + shipping + tax) + $0.30 |
| International orders | Transaction fee is 3.5% + $0.30 |
| Rounding | TCGplayer uses bankers rounding |
| Official worked example (used as a test) | $65.31 item, $0.99 shipping, 7% tax: commission $7.02 + $0.11, transaction fee $2.07, total $9.20 |
| Pro sellers (9.25% + 2.5% Pro Fee) | **NOT VERIFIED.** The Fees page caps each at $75; the Cap FAQ suggests one combined $75 cap. Not modelled. |
| Direct sellers (8.95% + Direct Fee) | Not modelled in v1. The Direct Fee article was not fetched. |

## Stripe (US): VERIFIED, checked 2026-12-01

**Source:** https://stripe.com/pricing, US version. From an Indian connection both /pricing and /us/pricing redirect to /in/pricing; the US page loaded after choosing Stripe's own United States/English locale.

| Rule | Value |
|---|---|
| Online domestic cards | 2.9% + 30¢ |
| Manually entered cards | +0.5% |
| International cards | +1.5% |
| Currency conversion | +1% |
| ACH Direct Debit | 0.8%, $5 cap |
| Instant Payouts | 1.5%, minimum 50¢ |
| Dispute received | $15 |
| In-person (Terminal) | 2.7% + 5¢; international cards +1.5%; Tap to Pay +$0.10 per authorization |
| Refunds | Not stated on the page (collapsed FAQ not read). The calculator does not model refunds. |

### Stripe additions, read 2026-12-17 (US English pages, built-in browser; opened through stripe.com/en-us/pricing)

| Rule | Value | Source |
|---|---|---|
| Card, ACH, Terminal, Instant Payout and dispute fees | Unchanged | https://stripe.com/payments/pricing |
| Invoicing | 0.4% per paid invoice (Starter), 0.5% (Plus); "Stripe Payments pricing will apply" too | https://stripe.com/invoicing/pricing |
| Subscriptions | 0.7% of Billing volume pay-as-you-go; or $620/month up to $100,000 (not modelled) | https://stripe.com/billing/subscriptions/pricing |
| Apple Pay, Google Pay, Link, Cash App Pay, Amazon Pay | 2.9% + $0.30 | https://stripe.com/pricing/local-payment-methods |
| Klarna / Affirm / Cash App Afterpay | from 5.99% + $0.30 / 6% + $0.30 / 6% + $0.30 | same page; Klarna "Starts at" on /payments/pricing |
| Surcharges | United States: credit cards only, maximum 3%; must follow law and network rules | https://docs.stripe.com/payments/cards/surcharge |

## Square (US): VERIFIED, checked 2026-12-01

**Source:** https://squareup.com/us/en/pricing

| Rule | Free | Plus | Premium |
|---|---|---|---|
| In-person (card present) | 2.6% + 15¢ | 2.5% + 15¢ | 2.4% + 15¢ |
| Online and invoice card payments | 3.3% + 30¢ | 2.9% + 30¢ | 2.9% + 30¢ |
| Manual entry or card on file | 3.5% + 15¢ | 3.5% + 15¢ | 3.5% + 15¢ |
| ACH bank transfer via invoice | 1%, $1 minimum (no cap printed) | 1%, $1 min, $10 cap | 1%, $1 min, $10 cap |
| International cards | +1.5% | +1.5% | +1.5% |

- The page does not state the Tap to Pay rate or the instant transfer fee, so neither is modelled.
- The Free-plan ACH invoice row is modelled exactly as printed (no cap). It is flagged in PROGRESS.md.

---

## Etsy (US): VERIFIED, checked 2026-12-01, re-checked 2026-12-06

**Re-check 2026-12-06:** read in the built-in browser. Automated fetch returned 403; the first load showed a DataDome check, which cleared on its own on reload.
- Pages: https://www.etsy.com/in-en/legal/fees/ ("Last updated on 05 Oct, 2026") and https://www.etsy.com/legal/etsy-payments/ ("Last updated on 24 Nov, 2026").
- **All modelled rules unchanged:**
  - listing $0.20
  - transaction 6.5% of price + delivery + gift wrap, not on US sales tax
  - processing "United States 3% + 0.25 USD", on the total including tax and postage
  - Offsite Ads 15%/12% at the $10K threshold, capped at $100 per order, not on US sales tax
- **Newly noted, not modelled:**
  - an optional one-time shop set-up fee, shown during onboarding if it applies
  - Pattern $15/month
  - a US instant transfer fee (amount shown at transfer)
  - US sales tax that may apply to Etsy fees

**Sources** (read in a browser; automated fetch returned 403)
- Fees & Payments Policy: https://www.etsy.com/legal/fees/ ("Last updated on 05 Oct, 2026")
- Etsy Payments Policy: https://www.etsy.com/legal/etsy-payments/ ("Last updated on 24 Nov, 2026")
- Help: https://help.etsy.com/hc/en-us/articles/115015628847 and https://help.etsy.com/hc/en-us/articles/360000338367

**Locale note:** the pages were served in the en-IN locale but contain the US-specific clauses used below. Re-check them from a US locale before launch.

| Rule | Value |
|---|---|
| Listing fee | $0.20 per listing (4 months). Multi-quantity listings auto-renew at $0.20 after each unit sells. |
| Transaction fee | 6.5% of displayed item price + shipping charged + gift wrap. US sellers: does not apply to sales tax. |
| Payment processing (US) | 3% + $0.25 per order, on the total sale including shipping and sales tax |
| Offsite Ads | 15% (shop under $10K in the past 365 days, can opt out) or 12% (once the shop has reached $10K, for life, mandatory). Base is item + shipping + gift wrap, excluding US sales tax. Capped at $100 per order. |
| Currency conversion | 2.5%, only when the listing currency differs from the payment account currency (not modelled) |
| Regulatory operating fee | Does not apply to the US |

**Not verified:**
- Whether gift wrap is in the processing base. The calculator has no gift-wrap input.
- Texas tax on seller fees. Not modelled.

## Whatnot (US): VERIFIED, checked 2026-12-01, re-checked 2026-12-07

**Re-check 2026-12-07:** read in the built-in browser.
- **Seller fees article (dated Nov 26, 2026):** US rate card identical, with all 6 rows × 7 tiers and the same thresholds. Commission is on the item price only. Processing is 2.9% + $0.30 on item + buyer-paid shipping + tax. Rates as low as 3% are custom deals only.
- **High-value article (updated Dec 3, 2026):** still active, with the same terms. 0% on the portion over $1,500; categories Comics & Anime, Toys & Hobbies, Coins & Money, TCG, Entertainment Cards, Sports Singles, Bags & Accessories, Jewelry & Watches. Breaks and Surprise Products are excluded.
- **New source, Coins & Money:** https://help.whatnot.com/hc/en-us/articles/14477076380941 (Oct 22, 2026).
  - Live shows: Coins & Bullion, Paper Money & Currency, Gold Nuggets, Ancient Coins.
  - Marketplace: Coins & Bullion, Paper Money & Currency.
  - Used to clarify the Coins label; no rate change.
- **Not modelled:** the "Black Friday Weekend Live" promotion (one weekend, ended), new-seller 0% promotions, and Premier Shop (its discount ended Nov 1, 2026 in tiered markets).

**Sources** (read in a browser)
- Seller fees: https://help.whatnot.com/hc/en-us/articles/4847069165965-Whatnot-seller-fees (updated Nov 26, 2026; the tiered structure has applied since Sept 21, 2026)
- High-value orders promotion: https://help.whatnot.com/hc/en-us/articles/27912945518733 (July 31, 2026)
- whatnot.com/seller/fees returned 403 and was not used.

**Commission**
- Base: item sale price only. Shipping and buyer-paid tax are excluded.
- Tier: set by total sales in the previous 28-day period.

| Category | Standard $0–14,999 | T1 $15K–34,999 | T2 $35K–49,999 | T3 $50K–99,999 | T4 $100K–249,999 | T5 $250K–499,999 | T6 $500K+ |
|---|---|---|---|---|---|---|---|
| Sports | 8.00% | 7.75% | 7.50% | 7.25% | 7.00% | 6.75% | 6.50% |
| TCG | 8.00% | 7.75% | 7.50% | 7.25% | 7.00% | 6.75% | 6.50% |
| Fashion | 8.00% | 7.00% | 6.50% | 5.50% | 5.00% | 4.50% | 4.50% |
| Other Collectibles | 8.00% | 7.25% | 6.50% | 6.00% | 5.00% | 5.00% | 5.00% |
| Coins | 4.00% | 3.90% | 3.80% | 3.70% | 3.60% | 3.55% | 3.50% |
| Other | 8.00% | 7.00% | 6.50% | 5.50% | 4.00% | 4.00% | 4.00% |

**Other rules**
- **Payment processing:** 2.9% + $0.30 per transaction, on item + buyer-paid shipping + tax.
- **High-value promotion** (limited time; eligible categories only; an optional checkbox in the calculator): 0% commission on the part of the sale price over $1,500.

**Not verified:**
- The official mapping of sub-categories (Comics, Electronics and so on) to the six rows. The user picks the row.
- Sales tax charged on Whatnot fees in some states. Not modelled.

## Poshmark (US): VERIFIED, checked 2026-12-01, re-checked 2026-12-07

**Re-check 2026-12-07:** read in the built-in browser.
- **Fee Policy, unchanged.** Exact text: "For sales under $15, the fee is a flat rate of $2.95. For sales $15 and above, the fee is 20% and you keep 80%." The fee is deducted "from the final order price". Listing is free.
- **Shipping Policy:**
  - One prepaid label per order supports up to 5 lbs, including "Items in the case of a Bundle order".
  - Packages over 5 lbs need an upgraded label.
  - Packages over 15 lbs are refused.
- **Bundle note:** the policy supports treating a bundle as one order for the fee.

**Sources**
- Fee Policy: https://poshmark.com/terms?poshmark=fee-policy#fee-policy
- Shipping Policy: https://poshmark.com/terms?poshmark=shipping-policy#shipping-policy
- Support: https://support.poshmark.com/s/article/297755057

| Rule | Value |
|---|---|
| Sales under $15 | Flat $2.95 fee |
| Sales of $15 and above | 20% fee (seller keeps 80%) |
| Base | Final order price (after offers and seller discounts), not the listing price |
| Shipping | Buyer pays. Seller gets a prepaid label up to 5 lb; upgrades over 5 lb are paid by the seller. |
| Payout | Purchase price excluding taxes, minus fees |
| Texas | Additional Texas Seller Fee Tax since Oct 1, 2025. Rate not read, not modelled. |

**Not verified:**
- Seller-paid shipping discount amounts.
- Whether a bundle counts as one sale for the $15 threshold. The calculator treats an order as one sale, per "final order price".
- Whether buyer-paid shipping is excluded from the base. The calculator excludes it, because shipping is paid to Poshmark for the label.

---

## Added 2026-12-11 for FAQ answers (Mercari, Square, Stripe; automated fetcher)
| Rule | Value | Source |
|---|---|---|
| Mercari listing fee | None ("Listing an item is always free on Mercari") | https://www.mercari.com/us/help_center/article/169/ (Updated 10/23/2026) |
| Mercari Buyer Protection fee | 3.6% of item price + buyer-paid shipping, paid by the buyer | https://www.mercari.com/us/help_center/article/235/ |
| Square in-person rate | One "Tap, dip, or swipe" rate per plan (2.6% / 2.5% / 2.4% + 15¢). Card-brand wording NOT FOUND, so not claimed. | https://squareup.com/us/en/pricing |
| Square card surcharges | US sellers can surcharge **credit** cards only (open beta). Capped at 3% of the total. Not allowed on debit, ACH, tips or split tender. Prohibited in CT, ME, MA and PR; restricted in CA, CO, FL, KS, NY, OK and TX. Not supported on Kiosk, Virtual Terminal or Square Website. | https://squareup.com/help/us/en/article/8596-set-up-and-manage-card-surcharges |
| Stripe refunds | "Stripe's processing fees from the original transaction aren't returned." Refunds "might incur a fee." | https://docs.stripe.com/refunds |
| Stripe card rate, US (re-checked 2026-12-14, US English page, built-in browser) | "2.9% + $0.30 per successful transaction for domestic cards" | https://stripe.com/payments/pricing |
| Stripe standard payouts (2026-12-14) | "pay out your funds on our standard schedule for free." Instant Payouts: "1.5% of Instant Payouts volume, Minimum fee of $0.50" | https://stripe.com/payments/pricing |
| Stripe disputes (2026-12-14) | Dispute received fee $15.00. Dispute countered fee $15.00 "for each dispute you respond to manually. You get this fee back for won disputes." No "appealed" fee is shown on this page today. | https://stripe.com/payments/pricing |
| Stripe custom pricing (2026-12-14) | "Design a custom package – for businesses with large payment volumes or unique business models." IC+ pricing, volume discounts, multi-product discounts. | https://stripe.com/payments/pricing |

## Mercari (US): VERIFIED, checked 2026-12-01

| Rule | Value | Official URL |
|---|---|---|
| Selling fee | 10% | https://www.mercari.com/us/help_center/article/169/ (page "Updated 10/23/2026") |
| Selling fee base | Item price + buyer-paid shipping (sales tax not included) | https://www.mercari.com/us/help_center/article/2518/ (updated 1/6/2025) |
| Applies to | Listings created or updated on/after Jan 6, 2025. Older listings have no seller fee until updated (the buyer pays a legacy fee). | article/169 |
| Payment processing fee | None for buyer or seller under the current structure | article/2518 |
| Buyer Protection fee | 3.6% of item + buyer-paid shipping, paid by the **buyer** (does not reduce seller payout) | article/169 |
| Direct deposit (ACH) | Free. A failed deposit costs $2. | article/2518 |
| Instant Pay | $3 flat per cash-out (up to $600/month, once a day) | article/169 |
| Cancelation fee (frequent cancelers) | 5% of item price, max $25 (not modelled) | article/169 |
| Authenticate | $5 seller fee. Authenticate Certificate $10. | article/169 |

Note: article/2518 says "Starting January 6, 2024". This appears to be a typo for 2025 (article/169 and the rest of 2518 say 2025).

---

## Grailed — NOT VERIFIED, checked 2026-12-01

- The official fee pages on support.grailed.com returned HTTP 403 to automated fetching:
  - articles 30282580172045 ("What are the fees")
  - 30299544492301 (payment processing)
  - 30299088797325 (international sellers)
- The official Terms (https://www.grailed.com/about/terms, effective Sept 3, 2026) define the fee **bases** but give **no rates**:
  - The commission is charged on the total transaction amount, excluding tax. It includes shipping only when the seller is not using a Grailed label.
  - The processing fee is charged on the total including shipping and tax.
- No rates have been recorded. The calculator was skipped.

## Depop (US) — NOT VERIFIED, checked 2026-12-01

- Official newsroom, published 15 Jul 2024: https://news.depop.com/company-news/depop-removes-selling-fees-in-the-united-states-evolves-fee-structure/
  - The US selling fee is 0%.
  - Buyers pay a marketplace fee.
  - "the usual payment processing fee will still apply". The rate is not stated.
- The help-centre fee pages returned HTTP 403:
  - depophelp.zendesk.com articles 360001791127, 21752555753361 and 10110299060753
  - depop.com/sell/
- The processing and boosting rates could not be read from an official page. The calculator was skipped.
