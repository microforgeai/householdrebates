# Prompt 49 – Shepparton, a crawlable A–Z of towns, a regional plan and stronger internal links (16 Nov 2026)

## Goal
From Venture Architect's live review (16 Nov 2026):
- `/victoria/shepparton/` is planned (map row 48), already written (`site/src/content/areas/vic/shepparton.mdx`) and still gated. The checker already holds its link (`specificLgaAreaUrls["Greater Shepparton"]`) but hides it.
- Town names only appear on `/victoria/postcode/` after the JavaScript search runs, so a search like "Wodonga energy rebates" has nothing to land on.
- Large regional councils have no page yet (Bass Coast, East Gippsland, Baw Baw, Wellington, Surf Coast, Wodonga, Campaspe, Warrnambool).
- 13 guides have only 4–6 internal links pointing at them, including money pages.

NSW is out of scope. Don't build or plan anything for NSW in this prompt.

## Standing rules (apply to every part)
- **Branch:** create `feat/p49-areas-towns-links` from the current `main` (expected at `6ae81ce` or later; if an earlier prompt from 45–49 has been merged since, start from that newer `main`). Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** save this prompt as `prompts/49-areas-towns-internal-links.md` (exact text).
- **SEO guard:** `check-seo-unchanged` must pass. No title, meta description, canonical, robots, H1, `og:title` or JSON-LD type may change on any existing URL unless a part below names that URL and field. Where a part does allow a change, update `docs/design/p42/seo-before.json` **only for the named URL and fields**, and paste the before and after values into your report.
- **Figures:** every dollar figure, percentage or date-bound rule goes through the existing figures collection (`site/src/content/figures/vic-veu.yaml`) and `<Money>` / `<MoneyPair>` / `HeroBlock`, with its label, scenario, source and check date. Never type a number into copy. No `$` in titles, schema or FAQ answers. Nothing UNVERIFIED. Any new source goes in `site/src/content/sources/` with `checkedOn` set to the day you actually opened the page.
- **Shepparton:** the local program (Goulburn Murray Solar Savers) cites GMCA only (`gmca-solar-savers`). Never cite or link the council's own Solar Savers page.
- **Security and size:** the CSP stays exactly as it is (`default-src 'self'` …, no inline styles or scripts). No new runtime dependencies (dev-only use of existing tools is fine). The island JS budgets in `check-bundles.mjs` stay; don't raise a cap.
- **Banners:** the `RuleStatusNotice` election banner stays on every page and section that shows a VEU, gas-rule or Solar Homes figure. `check-copy.mjs` banned phrases still apply.
- **Flags:** `PUBLIC_LEADS_ENABLED`, `PUBLIC_ALERTS_ENABLED`, `legalReviewed` and `alertsLegalReviewed` stay false. Any new flag added by this prompt defaults to **off**.
- **Tests (all must pass with every flag off):** `npm run build`, `npm run check` (every guard, including `check-seo-unchanged`, `check-legal`, `check-figures`, `check-overlap`, `check-bundles`), Vitest, and Playwright including the axe checks.
- **Docs:** add a dated entry (16 Nov 2026 or the day you run it) to `CHANGELOG.md` using its Added / Changed / Fixed / Ops / Docs format, and update `docs/CHECKLIST.md` (tick what this prompt finishes, add any new go-live steps it creates).
- **No secrets** in commits, reports or chat. Placeholders like `<<NAME>>` only.

### SEO in this prompt
- No title, description, canonical, H1 or schema change on any existing URL.
- Releasing Shepparton adds one new URL. Add **only** `/victoria/shepparton/` to the SEO baseline (an addition, not a change) and report its fields. The sitemap goes from 72 to 73 URLs.

---

## Part A – Shepparton (IB-7)
Read `prompts/22-shepparton-gated.md`, especially the **14 Nov 2026 addendum**, which still applies.
1. **Re-verify (read-only, in a normal browser):**
   - GMCA (`https://www.gmca.org.au/`, source `gmca-solar-savers`): is Goulburn Murray Solar Savers still described as open to Greater Shepparton residents? Record the date and time (Melbourne), what it says, quoted exactly, and any dollar amount with its sentence.
   - The 4 facts the page relies on: the 13 postcode rows (from `postcodes.csv` / `site/src/data/postcodes.json`), ABCB climate zone 4, Energy Victoria's regional cold insulation example, and the Hume provider directory listing. Record each value and date in `docs/expansion-log.md` under "Shepparton verification, <date>".
   - **Cite GMCA only for the program.** Don't cite or link the council's own Solar Savers page, even if it loads (if it does, note it for Venture Architect).
2. **Decide what to build, by the evidence:**
   - GMCA still confirms the program → release with the program, citing `gmca-solar-savers`, with no dollar amount unless GMCA itself states one (then as a figure with GMCA as source).
   - GMCA no longer confirms it, or the page is down on two tries on different hours → release **without** the program section, and say so.
3. **Release on the branch** (this commit is a proposal; Guri's merge is the release decision, and he may still choose to keep Shepparton gated, in which case this commit is dropped): add row 48 to `enabledRows` in `site/src/data/rollout.json`, update `checkedOn` dates you re-verified, and check that the page now appears in the sitemap, the footer and "Find your area" lists, the homepage area chips (if regional areas show there), and the checker's Greater Shepparton link.
4. **Inbound links** (map row 48): add a contextual link from `/victoria/bendigo/`, `/victoria/mitchell/` and `/victoria/solstice-gas-shutdown-towns/`.
5. `check-overlap` (containment ≤ 0.25) and the anti-doorway rule must pass: the page needs its 4 local facts plus the program (or the 4 facts alone if released without it).

## Part B – Crawlable A–Z of Victorian towns (IB-7)
On `/victoria/postcode/` (no new URL), below the existing lookup, add a server-rendered "Victorian towns A–Z" section built at build time from `site/src/data/postcodes.csv` (or the JSON built from it):
- Group by first letter, each letter a native `<details>`/`<summary>` (zero JS, collapsed by default except perhaps "A"). Content inside collapsed `<details>` is still in the HTML.
- Each locality is a link to `/victoria/eligibility-checker/?pc=NNNN` (the existing `?pc=` pre-fill), followed by its postcode, and, where an enabled area page covers that postcode, a second link to the area page.
- Skip PO-box-only postcodes (where `notes` says PO box / non-residential, or `dwellings_2021` is 0).
- Don't add any locality text to the page `<title>`, H1 or description.
- **Size budget:** the page's HTML must grow by no more than **45 KB gzipped**; record before and after. Lighthouse mobile on `/victoria/postcode/` stays ≥ 95 in all four categories. If you can't meet both, STOP and report the numbers and options (for example a separate `/victoria/towns/` page, which would need Guri's yes because it's a new URL).
- Acceptance: "Wodonga", "Warrnambool", "Traralgon", "Wonthaggi" and "Bairnsdale" appear in the static HTML of `/victoria/postcode/` (check with `curl` against `serve-dist`, JS off). Axe clean; headings in order; no duplicate IDs.

## Part C – Regional councils plan, no pages (Wave 5)
Write `docs/wave5-regional-plan.md` only. Don't create pages, rows or rollout entries; Venture Architect wants measurement first (prompt 48's checker counts and the GoAccess report) to show regional demand before building.

For each of these councils, using `postcodes.csv` and official sources only: **Bass Coast, East Gippsland, Baw Baw, Wellington, Surf Coast, Wodonga, Campaspe, Warrnambool**, plus any other regional council with more than 15,000 dwellings in 2021 that has no page (list them):
- dwellings (2021), postcodes, and the VEU Table A split (Metropolitan/Regional, gas or no gas, climatic region, heat pump zone)
- proposed URL slug under `/victoria/` (check it doesn't clash with anything in `url-map.csv`)
- candidate local facts that would pass the anti-doorway test, each with an official source to open (council or alliance sites, Energy Victoria, ABCB). Mark each **"to verify"**; don't assert any program is running.
- the overlap risk with existing pages (for example Latrobe Valley vs Baw Baw/Wellington)
- a suggested build order by dwellings and local-fact strength

## Part D – Stronger internal links to under-linked guides
The live crawl counted these as having the fewest inbound internal links (4–6):
`/victoria/gas-vs-heat-pump-running-costs/` (4), `/victoria/business-cold-rooms-refrigeration/`, `/victoria/business-hot-water-motors/`, `/victoria/can-you-claim-veu-twice/`, `/victoria/ducted-gas-to-split-systems/`, `/victoria/electric-heater-to-reverse-cycle/`, `/victoria/electric-hot-water-to-heat-pump/`, `/victoria/gas-hot-water-ban-exemptions/`, `/victoria/gas-hot-water-broken-before-or-after-march-2027/`, `/victoria/how-long-does-an-upgrade-take/`, `/victoria/landlords-rental-standards-2027/`, `/victoria/other-veu-discounts/`, `/victoria/solar-hot-water-rebate/` (6 each).
1. Before you start, count inbound links per URL from the built `site/dist` (unique source pages, excluding the footer and header) and save it to `docs/review/inbound-links-before.csv`.
2. Add contextual in-body links (a sentence where the link genuinely helps the reader) from relevant hubs, guides, area pages and the checker's result links (`site/src/data/eligibility/result-links.ts` / `links-data.json`), so each URL above has at least **9** unique in-body source pages. Footer or nav links don't count.
3. Descriptive anchor text, no exact-match repetition across pages, no more than 2 new links per source page, and no link to a gated page.
4. `check-links`, `check-overlap` and `check-bundles` must pass (the checker link data must not push the checker over budget).
5. Save the after counts to `docs/review/inbound-links-after.csv`.

---

## Acceptance
- `/victoria/shepparton/` builds, is in the sitemap (73 URLs), passes every guard, and cites GMCA only for the program. The baseline gains only that URL.
- The A–Z section is in static HTML with the five test towns, within the size budget, Lighthouse ≥ 95.
- `docs/wave5-regional-plan.md` exists; no new pages besides Shepparton.
- Every under-linked URL has ≥ 9 in-body inbound links; before and after CSVs committed.
- All standing-rule tests pass.

## Report
Branch and commits (one per part). The Shepparton verification log and which release option the evidence supported. A–Z size and Lighthouse numbers. The Wave 5 table (summary). The inbound-links before/after table. Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed. After deploy (separate yes), the IndexNow ping for the new URL is a separate step.
