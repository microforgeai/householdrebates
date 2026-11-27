# Prompt 46 – Homes and small businesses on the front door, solar wording, checker fixes (16 Nov 2026)

## Goal
Venture Architect's live review (16 Nov 2026) found:
- The homepage title, H1 and hero speak to households only, and the "Business upgrades" card sits 8th of 8. The business plan targets homes **and** small businesses, and business enquiries are worth more. The business path itself is real (checker Step 1 is Residential/Business, there's a business hub and 4 business pages).
- Two solar pages call the 1 July 2027 move of Solar Homes into VEU "legislated". Solar Victoria calls it an announcement (17 Oct 2026), and it's exposed to the 28 Nov election.
- The checker shows a combined VEU + Solar Homes hot water figure to Solstice customers whose home is under 2 years old, even though the VEU line doesn't apply to them. That overstates the benefit for a vulnerable group.
- Three small checker display issues (C1, C3, C4), mixed check dates on one page, and inline `style=""` attributes the CSP blocks on 24 pages.

Evidence: Venture Architect's `live-review-2026-11-16.md` (sections 3–5 and 7) and `live-checker-tests-2026-11-16.json` (16 checker runs, each with its `#a=` share-link URL, answers and full result text). Both should already be in `docs/review/2026-11-16/` on the Mac; commit them there in your first commit. If the JSON is missing, STOP and ask Guri for it before Part E.

## Standing rules (apply to every part)
- **Branch:** create `feat/p46-home-business-checker` from the current `main` (expected at `6ae81ce` or later; if an earlier prompt from 45–49 has been merged since, start from that newer `main`). Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** save this prompt as `prompts/46-home-business-checker-polish.md` (exact text).
- **SEO guard:** `check-seo-unchanged` must pass. No title, meta description, canonical, robots, H1, `og:title` or JSON-LD type may change on any existing URL unless a part below names that URL and field. Where a part does allow a change, update `docs/design/p42/seo-before.json` **only for the named URL and fields**, and paste the before and after values into your report.
- **Figures:** every dollar figure, percentage or date-bound rule goes through the existing figures collection (`site/src/content/figures/vic-veu.yaml`) and `<Money>` / `<MoneyPair>` / `HeroBlock`, with its label, scenario, source and check date. Never type a number into copy. No `$` in titles, schema or FAQ answers. Nothing UNVERIFIED. Any new source goes in `site/src/content/sources/` with `checkedOn` set to the day you actually opened the page.
- **Shepparton:** the local program (Goulburn Murray Solar Savers) cites GMCA only (`gmca-solar-savers`). Never cite or link the council's own Solar Savers page.
- **Security and size:** the CSP stays exactly as it is (`default-src 'self'` …, no inline styles or scripts). No new runtime dependencies (dev-only use of existing tools is fine). The island JS budgets in `check-bundles.mjs` stay; don't raise a cap.
- **Banners:** the `RuleStatusNotice` election banner stays on every page and section that shows a VEU, gas-rule or Solar Homes figure. `check-copy.mjs` banned phrases still apply.
- **Flags:** `PUBLIC_LEADS_ENABLED`, `PUBLIC_ALERTS_ENABLED`, `legalReviewed` and `alertsLegalReviewed` stay false. Any new flag added by this prompt defaults to **off**.
- **Tests (all must pass with every flag off):** `npm run build`, `npm run check` (every guard, including `check-seo-unchanged`, `check-legal`, `check-figures`, `check-overlap`, `check-bundles`), Vitest, and Playwright including the axe checks.
- **Docs:** add a dated entry (16 Nov 2026 or the day you run it) to `CHANGELOG.md` using its Added / Changed / Fixed / Ops / Docs format, and update `docs/CHECKLIST.md` (tick what this prompt finishes, add any new go-live steps it creates).
- **No secrets** in commits, reports or chat. Placeholders like `<<NAME>>` only.

### Allowed SEO change in this prompt (homepage only)
On `/` only, you may change the **title**, the **H1** and therefore `og:title`. Nothing else in the baseline changes: not the meta description, not canonical, not schema types, and no other URL. Update `docs/design/p42/seo-before.json` for those three `/` fields only and paste before and after into the report.

---

## Part A – Homepage for homes and small businesses (IB-4, P1)
Files: `site/src/content/pages/home.mdx`, `site/src/layouts/HomeLayout.astro`.

1. **Title** (`home.mdx` `title`): `Victoria Energy Rebates for Homes & Businesses (2026)` (53 characters; must stay ≤ 60).
2. **H1:** add `h1: "Victorian Energy Upgrade Discounts for Homes & Small Businesses"` to `home.mdx` (HomeLayout already uses `d.h1 ?? d.title`). If the H1 wraps to more than 3 lines at 375px or pushes the H1 top past 300px, shorten to `Energy Upgrade Discounts for Victorian Homes & Businesses` and say so.
3. **Hero lead** (`answer`, first sentence only, because the hero shows one sentence): start with "Victorian homes and small businesses can cut upfront upgrade quotes through Victorian Energy Upgrades (VEU) discounts, and households can also stack Solar Homes rebates where eligible." Keep the rest of the answer's meaning; keep the "engage an accredited provider before buying" sentence.
4. **Two audience buttons** under the postcode form, zero-JS links styled as a pair: "For my home" and "For my business".
   - "For my home" → the checker with Residential chosen.
   - "For my business" → the checker with Business chosen.
   - The checker already restores state from `#a=` (see `site/src/lib/checker/share.ts`; it accepts a state with only `S1`). Test `#a=` + base64url of `{"S1":"business"}` and `{"S1":"residential"}`. Use it only if it lands on Step 2 of the right branch with nothing else pre-answered and no result screen. If it doesn't, add the smallest possible support (for example `?s1=business`) inside the checker within the existing bundle budget, or, if that's not clean, point "For my business" at `/victoria/business-energy-upgrades/` and "For my home" at the postcode box. Report which you used.
   - The postcode form stays the main action. Homepage `scrollHeight` at 375×812 stays ≤ 6,500px.
5. **Business card:** move "Business upgrades" to **2nd** in `upgradeCards` and give it a labelled figure: `figureId: 'vic-veu-biz-rcac-ducted-gas-56kw'`, `figureLabel: 'Business: ducted gas → 56 kW ducted'`. It must render through the same `<Money>` path as the other cards, with "Indicative discount (the provider confirms)", the source (Energy Victoria heating and cooling page) and its check date. Confirm the election banner still covers the cards.
6. Lighthouse mobile (local, `scripts/serve-dist.mjs`) on `/` stays **≥ 95** in all four categories. Record the scores.

## Part B – Solar "legislated" → "announced" (IB-9)
1. On `/victoria/solar-panel-rebate/` and `/victoria/veu-vs-solar-homes/` (`site/src/content/guides/vic/solar-panel-rebate.mdx`, `veu-vs-solar-homes.mdx`), change "Under currently legislated Victorian policy" to "Under the Victorian Government's announcement of 17 October 2026". Cite source `solarvic-pv-into-veu` next to it. Re-open that page and set its `checkedOn` to the day you checked; if the page no longer says the move is planned for 1 July 2027, STOP and report.
2. Grep `site/src` for every other `legislated`. For each hit, report the file, the sentence and whether it's about the solar → VEU move. Fix body copy about the solar move the same way. **Don't** change any title or meta description (for example `/victoria/new-homes-all-electric-2027/` description says "Under currently legislated rules"); list those for prompt 47 instead.

## Part C – Checker: Solstice combined figure (IB-8 C2, P2)
Case: `T4_3515_solstice` in `live-checker-tests-2026-11-16.json` (3515 Marong, Solstice, home 1 year old, gas hot water → heat pump). The result shows the VEU + Solar Homes "combined up to …" figures even though no VEU hot water line is available.

Fix: only show the `vic-hw-combined-solar-homes`, `vic-hw-combined-solar-homes-local`, `vic-hw-combined-solarvic-other` and `vic-hw-combined-solarvic-local` figures when at least one VEU hot water line (RW-1 to RW-4) is **Likely**. Solar Homes' own line and the Solstice top-up (SOL-2) still show. Find where combined figures are attached (`site/src/data/eligibility/vic-rules.ts`, `site/src/lib/checker/rules*.ts`, `CheckerResult.tsx`) and fix it in the rules layer, not by hiding HTML.

Add a unit test for T4 (no combined figure) and for T1 (`T1_3427_guri`, combined figure still shows).

## Part D – Checker display fixes (IB-8 C1, C3, C4, P3)
- **C1:** when R4 (home type) is "other-not-sure", the weather sealing line (RD-1) must show **Possibly**, matching the G-NOTSURE banner. Case `X_RD_other`.
- **C3:** ducted gas → "4 single splits" currently sits under one "Minimum you pay: at least $3,000" line. Show the co-payment per option line: single splits under 10 kW → the per-unit co-payment figure; multi-split → the size-based co-payment figure. Use the existing figures: `vic-veu-copay-split-under-10kw` (each single split under 10 kW), `vic-veu-copay-multisplit-under-10kw` and `vic-veu-copay-multisplit-10kw-plus` (multi-split by size), and `vic-veu-copay-ducted` (ducted). Don't type numbers. Cases `T1_3427_guri` and `X_multisplit_10kw`.
- **C4:** the RD-2 gas heater safety caveat prints twice (info card and inside RD-1). Show it once, as the info card. Case `X_RD_house_gasheater`.

## Part E – Re-run the 16 live cases
Write a Playwright spec (`site/tests/e2e/p46-checker-cases.spec.ts`) that loads each `url` from `live-checker-tests-2026-11-16.json` against the local build and compares the result text with the stored `text`. Only the lines intended by Parts C and D may differ. Put a table of every case in the report: unchanged / changed (and what changed).

## Part F – One "Figures checked" date per page, and inline styles (IB-9, P3)
1. Page-level check dates (the homepage trust chip "Figures checked …", bylines and any page summary date) show **one** date: the **oldest** `checkedOn` among the figures on that page. Each figure's own line keeps its own source and check date; don't remove those. Report the homepage date before and after.
2. Find every inline `style=""` attribute in the built HTML (the review counted 24 pages; `grep -rl 'style="' site/dist`). Move each into a class in `site/src/styles/` so the CSP stops blocking it. The CSP itself doesn't change. After the build, `grep -c 'style="' site/dist -r` must be 0 (SVG presentation attributes like `fill=` are fine). Check the pages look the same as before at 375 and 1280 (screenshots of 3 affected pages, before and after, into `docs/design/p46/`).

---

## Acceptance
- `/` title, H1 and og:title are the new ones; every other SEO field on every URL is unchanged (`check-seo-unchanged` passes with the 3-field baseline update).
- The hero speaks to homes and small businesses, both audience buttons work with JS off, and the business card is 2nd with a labelled, sourced, dated figure.
- Lighthouse mobile ≥ 95 on `/` and `/victoria/eligibility-checker/`. Homepage ≤ 6,500px at 375×812. Bundle budgets unchanged.
- T4 shows no combined figure, T1 still does; C1, C3 and C4 fixed; the 16-case table shows only intended changes.
- No body copy calls the solar → VEU move "legislated".
- 0 inline `style=""` in `site/dist`; CSP unchanged.
- All standing-rule tests pass.

## Report
Branch and commits (one per part). SEO before/after for `/`. Which audience-button approach you used. Lighthouse scores. The `legislated` table. The 16-case table. Screenshots of `/` at 375×812 and 1280×800, light and dark, into `docs/design/p46/`. Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed.
