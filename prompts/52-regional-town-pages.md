# Prompt 52 – Benalla, Moira and Surf Coast pages, plus "towns and suburbs covered" on every area page (27 Nov 2026)

## Goal
Search Console (14–24 Nov 2026) shows people searching for rebates in towns that have no page:
- "heat pump rebates benalla" (16 impressions), "ducted rebates electric benalla" (8) and "ducted gas heating rebates benalla" (5)
- "air conditioning rebates cobram" (16)
- "hot water heat pump rebate vic torquay" (1)

There are also Bendigo suburbs ("veu rebates kangaroo flat", "maiden gully", "kennington", "energy upgrade marong") whose names only appear inside postcode tables. A competitor ranks a programmatic town page for Benalla, which validates the approach.

Prompt 49 planned regional councils without building them, pending demand evidence. **This Search Console data is that evidence** for three councils. Guri has approved building them (27 Nov 2026).

From `site/src/data/postcodes.csv` (verified 27 Nov 2026):

| Council (`primary_lga`) | Postcodes | Dwellings 2021 | VEU Table A |
|---|---|---|---|
| Benalla Rural City (`Benalla`) | 3670, 3671 *(PO box, 0 dwellings)*, 3672, 3673, 3725, 3726 | 7,066 | All Regional, Cold, heat pump zone 4; **5 of 6 postcodes (4 of 5 residential) have no reticulated gas** (only `3672` has mains gas) |
| Moira Shire (`Moira`; Cobram, Yarrawonga, Numurkah, Nathalia) | 3635–3641, 3643 *(PO box, 0 dwellings)*, 3644, 3649, 3727, 3728, 3730 | 14,720 | All Regional, Cold, zone 4; 7 of 13 without reticulated gas |
| Surf Coast Shire (`Surf Coast`; Torquay, Jan Juc, Anglesea, Aireys Inlet, Lorne) | 3221, 3228, 3230, 3231, 3232, 3235, 3240, 3241 | 20,302 | All Regional, **Mild**, zone 4; 4 of 8 without reticulated gas (no PO-box rows) |

Re-derive every number above from `site/src/data/postcodes.csv` yourself; don't copy this table into the site. **Shared postcode `3221`:** `postcodes.csv` assigns `3221` (Gnarwarre, Ceres, Barrabool; 291 dwellings) `primary_lga: "Surf Coast"` (68% Surf Coast, 32% Greater Geelong), and `site/scripts/check-postcodes.mjs` explicitly asserts `3221 primary_lga === 'Surf Coast'` while excluding `3221` from Geelong—so `3221` belongs on `/victoria/surf-coast/`.

See `docs/seo/seo-audit-2026-11-27.md` §3, §5. **Run after prompt 49 is merged** (it releases Shepparton, adds the A–Z of towns on `/victoria/postcode/`, and writes `docs/wave5-regional-plan.md`, whose research and slugs you should reuse for Surf Coast).

### Pre-run checks (confirm before editing)
- Confirm prompt 49 has merged onto `main`: `docs/wave5-regional-plan.md` exists and the crawlable A–Z of towns is live on `/victoria/postcode/` (or `/victoria/towns/` if 49 split it). If `docs/wave5-regional-plan.md` is missing, **STOP** and report that prompt 49 hasn't merged.
- Check whether row 48 (`/victoria/shepparton/`) is in `enabledRows` in `site/src/data/rollout.json`. If Guri kept Shepparton gated in 49, do not link to `/victoria/shepparton/` from Benalla/Moira; substitute another enabled regional/guide page (e.g. `/victoria/bendigo/` or `/victoria/solstice-gas-shutdown-towns/`).
- Check the last row number of `docs/url-map.csv` (currently 74 data rows; expected next free rows are **75–77**, or 76–78 if prompt 49 added a `/victoria/towns/` row).

## Standing rules (apply to every part)
- **Branch:** create `feat/p52-regional-town-pages` from the current `main`. Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** if `prompts/52-regional-town-pages.md` on `main` already matches this prompt (committed by the preflight branch), skip saving it; otherwise save it (exact text).
- **SEO guard:** no title, description, canonical, robots, H1, `og:title` or schema change on any **existing** URL. The 3 new URLs are **additions** to `docs/design/p42/seo-before.json` (report their fields). The sitemap grows by 3.
- **Anti-doorway:** each new page needs at least **5 verified local facts** (enforced by `site/src/content.config.ts` and the `localFacts` pattern in `site/src/content/areas/vic/mildura.mdx`), each with a source, and must pass `check-overlap` (containment ≤ 0.25 against every page). Table A facts count, but at least **2** facts per page must come from somewhere other than Table A (for example ABCB climate zone, a council or alliance program, a gas network fact, a local energy service). **If a page can't reach 5 verified facts, don't build it**: STOP for that page, keep the others, and report.
- **Programs:** never assert a council or alliance program is running unless its own official page says so on the run date (record the date, time and exact wording in `docs/expansion-log.md`). Status uses the existing `site/src/data/council-programs.json` model and `site/scripts/check-council-status.mjs`. Goulburn Murray Climate Alliance programs: cite GMCA's own page, as with Shepparton in prompt 49.
- **Figures, claims, security, banners, flags, tests, privacy, docs:** same as prompt 50. Figures only via the collection; nothing UNVERIFIED; no `$` in SEO fields; "may apply", never "you qualify"; CSP unchanged; no new dependencies; JS budgets unchanged; the election banner on every page showing VEU, gas-rule or Solar Homes figures; all flags false; `npm run build`, `npm run check`, `npm test` (Vitest) and `npm --workspace=site run test:e2e` (Playwright incl. axe) all pass; never write the server login username; dated `CHANGELOG.md` entry (`**Added:**`/`**Changed:**` format, referencing `(prompt 52)`); update `docs/CHECKLIST.md`.

---

## Part A – Research and verify (read-only, log first)
For each council, record in `docs/expansion-log.md` under "Regional pages verification, <date>":
1. Table A summary from `postcodes.csv` (postcodes, localities, area, gas, climatic region, heat pump zone, dwellings).
2. ABCB / NCC climate zone for the main towns (same source as other area pages).
3. Council and alliance energy programs, from the council's sustainability pages and GMCA (Benalla, Moira) or the relevant Surf Coast / Barwon sources: name, operator, status, exact quote, URL, date.
4. Any gas-network fact (for example towns without mains gas, LPG reliance), from official or Table A data only.
5. Proposed `localFacts` (at least 5, at least 2 non-Table-A), each with its `sourceId`.

## Part B – URL map and rollout
1. Add 3 rows to `docs/url-map.csv` (and `docs/url-map.md`) using the next free row numbers (expected 75–77), following the columns and style of the existing area rows (for example the Mildura row 60):
   - `/victoria/benalla/`
   - `/victoria/moira/`
   - `/victoria/surf-coast/` (use the slug from `docs/wave5-regional-plan.md` if it differs, and report that)

   Include `facts_checked_on`, the primary question, secondary questions and internal links.
2. Run `npm --workspace=site run import:urlmap`, add the rows to `enabledRows` in `site/src/data/rollout.json`, and make sure `check-urlmap` passes (sitemap and llms.txt counts go up by 3).

## Part C – Build the three pages
Create `site/src/content/areas/vic/benalla.mdx`, `moira.mdx` and `surf-coast.mdx` following the Mildura/Shepparton pattern (`areaGroup: regional`, `councils`, `postcodes` from `primary_lga`, `nccZone`, `localFacts`, `councilPrograms`, `faq`, `related`), with an answer-first intro, the postcode table, the local angle and 3–5 **unique** canonical FAQs.

| URL | title | description | Chars (t/d) |
|---|---|---|---|
| `/victoria/benalla/` | `Benalla Energy Rebates: VEU, Heat Pumps & LPG Homes` | `VEU heating, hot water and insulation discounts across Benalla Rural City, where most postcodes have no mains gas. Check your postcode and options.` | 51/147 |
| `/victoria/moira/` | `Cobram, Yarrawonga & Numurkah Energy Rebates (Moira)` | `VEU heating, cooling, hot water and insulation discounts across Moira Shire: Cobram, Yarrawonga, Numurkah, Nathalia and more. Check your postcode.` | 52/146 |
| `/victoria/surf-coast/` | `Torquay & Surf Coast Energy Rebates: VEU Guide` | `VEU heating, cooling, hot water and insulation discounts across the Surf Coast: Torquay, Jan Juc, Anglesea, Aireys Inlet, Lorne and more, by postcode.` | 46/150 |

- H1 as a question in the style of the other area pages (for example "What Energy Rebates Apply in Benalla and Surrounds?").
- **Local angles** (only as far as the verified facts support them):
  - Benalla: off-gas homes (link `/victoria/lpg-homes/`) and cold-climate heat pumps.
  - Moira: the split between gas and no-gas towns, plus summer cooling along the Murray.
  - Surf Coast: Mild climate region (smaller insulation factor than Cold areas, as on the Mildura page), coastal and holiday homes, and renters (link `/victoria/renters/`).
- Descriptions must stay true to the final page. If Part A disproves "most postcodes have no mains gas" for Benalla, rewrite that description and report it.
- **Checker:** add `"Benalla"`, `"Moira"` and `"Surf Coast"` entries (exact `primary_lga` keys) to `specificLgaAreaUrls` in `site/src/lib/checker/links-data.json`, with labels like the others (e.g. `"More about Benalla rebates"`). Checker JS within budget.
- **Inbound links:** at least **6** in-body links to each new page from relevant pages, for example:
  - Benalla and Moira: from `/victoria/shepparton/` (if released in 49; otherwise `/victoria/bendigo/` or `/victoria/solstice-gas-shutdown-towns/`), `/victoria/mitchell/`, `/victoria/lpg-homes/` and `/victoria/postcode/` (A–Z entries from 49 should point to the new area pages automatically where postcodes match; check this).
  - Surf Coast: from `/victoria/geelong/`, `/victoria/renters/` and `/victoria/postcode/`.

  Also verify the footer area groups (`site/src/components/Footer.astro`) and the homepage "Find your area" chips (`site/src/layouts/HomeLayout.astro`) include them automatically (both read `getCollection('areas')` filtered by `isUrlEnabled` and `areaGroup === 'regional'`; `site/src/data/metro-regions.json` is for the 5 Melbourne metro hubs only and does not need editing).

## Part D – "Towns and suburbs covered" on every area page
Add a server-rendered component (for example `site/src/components/TownsCovered.astro`) to `site/src/layouts/AreaLayout.astro` that lists, under an H2 "Towns and suburbs covered", the localities of the page's `postcodes` from `site/src/data/postcodes.json` (built from `postcodes.csv`):
- Alphabetical and de-duplicated.
- Skip PO-box-only or zero-dwelling postcodes (`dwellings_2021 === 0` or `notes` mentions PO box — same rule as 49's A–Z; this excludes `3671` in Benalla and `3643` in Moira).
- Each locality shows its postcode and links to `/victoria/eligibility-checker/?pc=NNNN`. Keep item text terse (e.g. `Locality (NNNN)`) with no repeated filler words per item.
- Zero JS, no inline styles; a native `<details>` is fine for long lists (Melbourne hubs), since its content is still in the HTML.

Rules:
- Don't add locality names to any `<title>`, H1 or description.
- `check-overlap` must still pass (hard cap 0.25 containment and Jaccard). **Preflight overlap check (27 Nov 2026):** adding `TownsCovered` to all existing area pages raises `/victoria/melbourne-east/` ↔ `/victoria/yarra-ranges/` from `0.2299` to `~0.2409` containment (just `0.009` under the cap). If any shared-postcode pair (for example Melbourne East ↔ Yarra Ranges, or Whittlesea ↔ Melbourne North) reaches `>= 0.25` containment, apply this fallback: on Melbourne metro hub pages (`areaGroup === 'melbourne-hubs'`), list only localities whose postcode is **not** already covered by a more specific enabled council/corridor page, and link to those council pages directly. If any pair still exceeds 0.25, STOP and report the pairs and numbers.
- Acceptance check: "Kangaroo Flat", "Maiden Gully", "Kennington", "Torquay", "Cobram" and "Yarrawonga" appear in the static HTML of their area pages (`curl` against `node site/scripts/serve-dist.mjs`, JS off).

---

## Acceptance
- Three new pages, each with at least 5 verified local facts (at least 2 non-Table-A), passing every guard; `seo-before.json` gains only these 3 URLs; the sitemap and llms.txt include them.
- Checker links, footer, area chips and at least 6 in-body inbound links each are in place.
- Towns lists render on every area page; overlap within the cap; the test localities are present in static HTML.
- All standing-rule tests pass.

## Report
Branch and commits (one per part). The verification log summary per council (facts, sources, dates; programs and status). The new URL-map rows. SEO fields of the 3 new URLs. Overlap numbers (highest pairs before/after Part D). Inbound link counts. Anything not built and why.

**STOP.** Guri reviews before anything is merged or deployed. After deploy (separate yes): `INDEXNOW=1`, and Guri requests indexing for the 3 new URLs.
