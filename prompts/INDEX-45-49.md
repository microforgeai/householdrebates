# Prompts 45–49: fixes from Venture Architect's live review (16 Nov 2026)

Source: `live-review-2026-11-16.md` (section 9, IB-1 to IB-10), plus `live-crawl-2026-11-16.json` and `live-checker-tests-2026-11-16.json`. Repo: `microforgeai/householdrebates`, `main` at `6ae81ce`.

Run them **one at a time, in this order**. Merge each after Guri's review before starting the next, because they all touch `CHANGELOG.md` and `docs/CHECKLIST.md`, and 45 and 48 both bump the privacy version. Every prompt branches from `main`, doesn't merge, push or deploy, and ends with a STOP.

**Before 46:** put `live-checker-tests-2026-11-16.json` (and the review) on the Mac at `docs/review/2026-11-16/`.

| # | File | IB tasks | Priority | Risk | Guri must decide |
|---|---|---|---|---|---|
| 45 | `45-trust-disclosure-wording.md` | IB-2 (banner + every present-tense "installers pay us"), IB-1 as a read-only curl check only, IB-9 privacy "planned" mail provider | P1, ship this week | **Low.** Copy only, plus a flag-driven notice variant. Unlocks the notice wording for this change only. | Notice wording: Option A (default) or B. Part D: change the `/about/` meta description too (needs a one-URL SEO baseline update)? Confirm Hostinger Mail as the alerts sender, or keep it "planned". |
| 46 | `46-home-business-checker-polish.md` | IB-4 (homepage for homes and small businesses), IB-9 (solar "legislated" → "announced", one check date per page, inline styles → CSS), IB-8 (C2 Solstice combined figure, C1, C3, C4) | P1 / P2 / P3 | **Medium.** Changes the homepage title and H1 (baseline updated for `/` only), checker rules. Re-runs all 16 live cases. | New title and H1 OK? ("Victoria Energy Rebates for Homes & Businesses (2026)" / "Victorian Energy Upgrade Discounts for Homes & Small Businesses"). Business button: checker or business hub (Antigravity reports which works). |
| 47 | `47-election-kit.md` | IB-5 | P1, must be ready before 28 Nov | **Low now, high at switch time.** Pending mode is byte-identical to live. | When to switch and which variant, only after Venture Architect re-verifies (30 Nov–5 Dec 2026). Any SEO title/description changes for the 2027 pages at switch time. |
| 48 | `48-waitlist-and-checker-events.md` | IB-6 (store-only waiting list, no sends), IB-3 Part B (cookieless checker counts). IB-3 Part A is already live (prompt 43). | P2 / P1 | **Higher.** New personal-data store and API routes, privacy, consent and breach-plan changes. Both flags off; nothing deployed. | Retention: 12 months then auto-delete (proposed). Consent wording (lawyer pack). Can collection start before the lawyer check if Guri waives it in writing? (Sending always needs the lawyer + PO box + Guri's yes.) When alerts start: email stored sign-ups directly, or one confirmation email first (lawyer question). |
| 49 | `49-areas-towns-internal-links.md` | IB-7 (Shepparton, A–Z towns on `/victoria/postcode/`), Wave 5 regional plan (doc only), internal links to 13 under-linked guides | P2 | **Low to medium.** One new URL (73 in sitemap). Postcode page gets heavier (45 KB gz cap). | Shepparton: release with the GMCA program, without it, or keep gated (merging the branch is the release). If the A–Z doesn't fit the budget: a new `/victoria/towns/` page? |

## Changed or dropped from the review
- **IB-1 (http 500): dropped as a fix.** False positive: from Guri's Mac both http hosts return 301, and the repo nginx config already redirects. The 500 came from the reviewer's outbound proxy. Kept as a read-only curl check in 45 Part A.
- **IB-3 Part A (GoAccess): dropped.** Already live from prompt 43. Only Part B (checker counts, flag off) is in 48.
- **IB-6:** changed from "optional" to Guri's decision: store-only, no confirmation email, separate `waitlist.sqlite`, flag off. The review's open double-opt-in question moves to the lawyer pack for when sending starts.
- **IB-9 privacy item:** wording only ("planned" provider) in 45, until the provider checklist item is ticked.
- **IB-10 (NSW readiness): dropped.** NSW is out of scope until Guri decides.
- **"Legislated" in SEO fields:** `/victoria/new-homes-all-electric-2027/` meta description says "Under currently legislated rules". Not changed (SEO guard); listed for the election switch in 47.

## Still open outside these prompts
- Alerts sender postal address (PO box) — blocks any send.
- Lawyer check — blocks leads, alerts and any waiting-list send.
- 24-month mailbox auto-delete in Hostinger Mail.
- Remove the Macedon bulk-buy note after 30 Nov; post-election re-check 30 Nov–5 Dec (before the 45-day limit around 28 Dec).
- Search Console sitemap confirmation; author bio (author page stays hidden).
