# finvoix.com: domain history (collected December 17, 2026)

## Question for Gemini
You are an experienced SEO consultant. Below is the recorded history of finvoix.com, a US fee calculator site. Please answer:
1. How much could the 2026 hack still be limiting Google rankings, and how would I tell that apart from the site simply being new?
2. Is anything missing from the clean-up?
3. Should I keep this domain or move to a new one? What evidence should decide it, and by when?
4. What should I do in the next 30 days to get US search traffic?

Separate facts from guesses, and do not promise rankings.

## Short version
- The domain was registered on July 1, 2026. I found no sign of an earlier owner or website.
- A WordPress site named "Finvoix" was installed on IONOS hosting. It was hacked.
- Hackers published fake Japanese shop pages under finvoix.com. They showed in Google mainly from July 29 to August 20, 2026.
- The current site is a new static site on Cloudflare, live since December 6, 2026. It does not use that WordPress.

## Timeline
| Date (2026) | What happened | Source |
|---|---|---|
| July 1 | Domain registered at Spaceship. First security certificates issued the same day | Domain registry (RDAP), certificate logs |
| July (exact date unknown) | WordPress installed on IONOS with the Rank Math SEO plugin | File path in an IONOS security email |
| July 8 | First recorded view in Google (1, home page) | Search Console |
| July 29 | Fake shop pages start showing in Google | Search Console |
| July 29 to August 20 | Peak: about 2,130 spam page addresses shown, about 2,980 views, 37 clicks | Search Console |
| After August 20 | Spam views fall to a few a week | Search Console |
| September 15 | Old WordPress plugin tells Bing about 1 page | Bing Webmaster Tools |
| About September 29 | IONOS blocks a malicious file hidden in the Rank Math plugin folder and emails a warning | IONOS security email |
| December 2 | New static site first published on a Cloudflare test address | Project notes |
| December 6 | finvoix.com connected to the new site | Project notes, registry, certificates |
| December 8 | Site opened to Google (it was set to noindex before) | Project notes |
| December 9 to 10 | Spam addresses set to return 410 Gone; removal request sent for /products/ | Project notes |
| December 13 | Search Console: no manual actions, no security issues | Owner's screenshots |
| By December 17 | Hacked WordPress deleted from IONOS | Owner's confirmation |
| December 17 | 20 of 27 real pages indexed | Search Console URL Inspection |

## What the hack looked like
- **Type:** it matches the pattern known as the "Japanese keyword hack".
- **Address patterns:** `/?shop/items/...`, `/hiroshi.php?...`, `/products/...`, and a few `/item.php?...` and `/?class/...`
- **Searches:** mostly Japanese product searches (golf clubs, trading cards, network switches) and terms such as "youtube33062".
- **Scale:** Search Console listed about 118,000 old addresses as "Not found" (seen December 2026), and 531,000 Google crawl requests in 90 days.
- **Entry point: not known.** Common causes are an outdated plugin or a weak password, but nothing confirms which.

## Google views and clicks, all recorded history
Total: 3,065 views and 41 clicks. Nearly all were spam.

| Month (2026) | Views | Clicks |
|---|---|---|
| July | 181 | 1 |
| August | 2,814 | 37 |
| September | 29 | 0 |
| October | 24 | 0 |
| November | 7 | 0 |
| December (to the 15th) | 10 | 3 |

| Address type | Addresses shown | Views | Clicks |
|---|---|---|---|
| `/?shop/items/...` | 1,581 | 2,238 | 25 |
| `/hiroshi.php` | 667 | 931 | 13 |
| `/products/...` | 28 | 128 | 9 |
| Other spam | 4 | 6 | 0 |
| Real Finvoix pages | 4 | 15 | 2 |

Rows in this table add up to more than the total because Google counts page-level data differently.

Top countries by views: Japan 2,294, USA 287, India 43, Vietnam 31, Thailand 30. The US views were almost all for spam pages.

## The site today
- 27 pages: 10 platform fee calculators, a max buy price calculator, 8 guides, and about, contact and policy pages.
- Every page loads, allows indexing and has the correct canonical address.
- The spam addresses tested return 410 Gone.
- Real US search views, December 1 to 15: 2. "final value fee calculator" at position 38 and "venmo goods and services fee calculator" at position 67, both for the home page.
- Analytics since December 9: 16 visitors, 15 from India, 1 from the UK, 0 from the US.
- No links from other websites are known.

## Could someone have owned it before July 2026?
Nothing found suggests it:
- The registry's creation date is July 1, 2026.
- The Internet Archive has no saved copies.
- Search Console has no views before July 8, 2026.

This is not proof. A domain that expired and was registered again also gets a new creation date, and an unused domain leaves little trace.

## Not checked
- Paid ownership history (for example DomainTools or WhoisXML API).
- The full certificate log (crt.sh failed on December 17). The log that worked may leave out expired certificates.
- Common Crawl (timed out), Google Safe Browsing's public page, and email blocklists.

## Daily Google views and clicks (days with at least one view)
| Date | Views | Clicks |
|---|---|---|
| 2026-07-08 | 1 | 0 |
| 2026-07-29 | 4 | 0 |
| 2026-07-30 | 11 | 0 |
| 2026-07-31 | 165 | 1 |
| 2026-08-01 | 278 | 5 |
| 2026-08-02 | 152 | 2 |
| 2026-08-03 | 217 | 4 |
| 2026-08-04 | 141 | 2 |
| 2026-08-05 | 135 | 2 |
| 2026-08-06 | 131 | 1 |
| 2026-08-07 | 77 | 0 |
| 2026-08-08 | 61 | 1 |
| 2026-08-09 | 125 | 4 |
| 2026-08-10 | 144 | 2 |
| 2026-08-11 | 149 | 3 |
| 2026-08-12 | 228 | 0 |
| 2026-08-13 | 209 | 5 |
| 2026-08-14 | 189 | 1 |
| 2026-08-15 | 223 | 3 |
| 2026-08-16 | 118 | 0 |
| 2026-08-17 | 76 | 0 |
| 2026-08-18 | 49 | 1 |
| 2026-08-19 | 58 | 0 |
| 2026-08-20 | 28 | 0 |
| 2026-08-21 | 4 | 0 |
| 2026-08-22 | 5 | 0 |
| 2026-08-23 | 2 | 0 |
| 2026-08-25 | 3 | 0 |
| 2026-08-26 | 4 | 0 |
| 2026-08-27 | 1 | 0 |
| 2026-08-28 | 6 | 1 |
| 2026-08-29 | 1 | 0 |
| 2026-09-01 | 1 | 0 |
| 2026-09-02 | 2 | 0 |
| 2026-09-03 | 6 | 0 |
| 2026-09-05 | 1 | 0 |
| 2026-09-07 | 1 | 0 |
| 2026-09-08 | 3 | 0 |
| 2026-09-15 | 2 | 0 |
| 2026-09-16 | 4 | 0 |
| 2026-09-17 | 4 | 0 |
| 2026-09-19 | 2 | 0 |
| 2026-09-24 | 1 | 0 |
| 2026-09-26 | 1 | 0 |
| 2026-09-27 | 1 | 0 |
| 2026-10-01 | 1 | 0 |
| 2026-10-02 | 1 | 0 |
| 2026-10-04 | 1 | 0 |
| 2026-10-09 | 3 | 0 |
| 2026-10-11 | 1 | 0 |
| 2026-10-14 | 3 | 0 |
| 2026-10-18 | 1 | 0 |
| 2026-10-21 | 2 | 0 |
| 2026-10-22 | 6 | 0 |
| 2026-10-23 | 1 | 0 |
| 2026-10-25 | 1 | 0 |
| 2026-10-26 | 2 | 0 |
| 2026-10-27 | 1 | 0 |
| 2026-11-05 | 1 | 0 |
| 2026-11-12 | 2 | 0 |
| 2026-11-13 | 1 | 0 |
| 2026-11-19 | 1 | 0 |
| 2026-11-24 | 2 | 0 |
| 2026-12-09 | 5 | 2 |
| 2026-12-10 | 3 | 0 |
| 2026-12-14 | 2 | 1 |
