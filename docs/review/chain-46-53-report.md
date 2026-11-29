# Chain Report: Prompts 46 → 47 → 49 → 50 → 51 → 52 → 53

**Date:** 27 Nov 2026
**Integration branch:** `release/p46-53` (branched from `main` at `0963b02`)
**Status:** Complete — all 7 prompts merged `--no-ff` onto `release/p46-53` with full build, check, Vitest, and Playwright suites passing.
**Safety boundaries verified:** `main` untouched (`0963b02`), nothing pushed, nothing deployed, VPS/DNS/Hostinger/GitHub untouched, all flags `false` (`PUBLIC_LEADS_ENABLED=false`, `PUBLIC_ALERTS_ENABLED=false`, `legalReviewed=false`, `alertsLegalReviewed=false`, `electionWatch.outcome="pending"`).

---

## 1. Summary Table

| Prompt | Feature Branch | Merge Commit on `release/p46-53` | Status | Verification Results |
|---|---|---|---|---|
| **46** | `feat/p46-home-business-checker` | `e8fde61` | Merged (`--no-ff`) | `build` OK, `check` OK, Vitest 100+15, Playwright 44/44, Lighthouse mobile `/` 100/100/100/100, checker 97/100/100/100 |
| **47** | `feat/p47-election-kit` | `b16d174` | Merged (`--no-ff`) | `build` OK, `check` OK (`check-election` OK), Vitest 100+15, Playwright 45/45, 10/10 HTML pages byte-identical in `pending` mode |
| **49** | `feat/p49-areas-towns-links` | `c09f96f` | Merged (`--no-ff`) | `build` OK, `check` OK, Vitest 100+15, Playwright 45/45, `/victoria/postcode/` `+29.1 KB` gz (<45 KB cap), Lighthouse mobile 95/100/100/100 |
| **50** | `feat/p50-seo-titles-intent` | `23d3212` | Merged (`--no-ff`) | `build` OK, `check` OK (`check-seo-unchanged` OK), Vitest 100+15, Playwright 45/45 |
| **51** | `feat/p51-energy-concessions` | `9f8515d` | Merged (`--no-ff`) | `build` OK, `check` OK (`check-seo-unchanged` OK), Vitest 100+15, Playwright 45/45, overlap ≤ 0.0182 |
| **52** | `feat/p52-regional-town-pages` | `7145292` | Merged (`--no-ff`) | `build` OK, `check` OK (`check-urlmap` 76/76, `check-overlap` max 0.2082), Vitest 100+15, Playwright 45/45 |
| **53** | `feat/p53-is-it-free` | `bac6526` | Merged (`--no-ff`) | `build` OK, `check` OK (`check-seo-unchanged` 0 baseline edits), Vitest 100+15, Playwright 45/45 |

---

## 2. Per-Prompt Full Reports

### Prompt 46 — Homepage home/business framing, Solar → VEU wording, checker fixes, and CSP cleanup
- **Branch & commits:** `feat/p46-home-business-checker` → merged at `e8fde61` (`08e9d7b`, `6c7d949`, `0896240`, `4b67c26`, `ee50b0d`, `09f2f42`, `bae87f6`).
- **Part A (Homepage):** Title updated to `Victoria Energy Rebates for Homes & Businesses (2026)` (53 chars); H1 set to `Energy Upgrade Discounts for Victorian Homes & Businesses` (57 chars — shortened from the 61-char candidate per Part A §2 because the longer string wrapped to 4 lines at 375px; now 2 lines, H1 top 174px, `scrollHeight` 6117px). Added zero-JS audience buttons (`For my home` → `/victoria/eligibility-checker/#a=eyJTMSI6InJlc2lkZW50aWFsIn0` and `For my business` → `/victoria/eligibility-checker/#a=eyJTMSI6ImJ1c2luZXNzIn0`). Promoted "Business upgrades" card to 2nd position with sourced 56 kW ducted business figure (`vic-veu-biz-rcac-ducted-gas-56kw`); updated `check-figures.mjs` to allow business figures on `home`.
- **Part B (Solar → VEU wording):** Reworded the 1 July 2027 Solar Homes → VEU move from "currently legislated" to "the Victorian Government's announcement of 17 October 2026" across `solar-panel-rebate.mdx`, `veu-vs-solar-homes.mdx`, and `victoria.mdx`; re-checked `solarvic-pv-into-veu.yaml` (`checkedOn: 2026-11-27`).
- **Parts C–D (Checker logic):** Omitted combined VEU + Solar Homes hot water figures when no VEU hot water rule (`RW-1`–`RW-4`) is Likely (fixing `T4_3515_solstice`); set `RD-1` to `possibly` when `R4=other-not-sure` (C1); added per-unit single-split co-payment alongside multi-split co-payment on `RH-3` (C3); removed duplicate `RD-2` safety note inside `RD-1` (C4).
- **Part E (Regression tests):** Added 16-case Playwright regression suite `site/tests/e2e/p46-checker-cases.spec.ts` comparing against `docs/review/2026-11-16/live-checker-tests-2026-11-16.json`.
- **Part F (CSP & check dates):** Unified page-level "Figures checked" dates (`HomeLayout`, `GuideLayout`, `AreaLayout`) to oldest figure `checkedOn`; replaced all inline `style=""` attributes across 7 components/layouts (`0` inline styles in `site/dist`). Captured 16 verification screenshots in `docs/design/p46/`.
- **Lighthouse mobile:** `/` **100/100/100/100**; `/victoria/eligibility-checker/` **97/100/100/100**.

### Prompt 47 — Election-day copy kit (pending mode only)
- **Branch & commits:** `feat/p47-election-kit` → merged at `b16d174` (`de9c782`, `037241d`).
- **Implementation:** Added `electionWatch.outcome: "pending"` in `site/src/data/rule-status.json`, 11 surfaces with exact SHA-256 hashes in `site/src/data/election-copy.json` (covering `RW-8`, `RH-9`, `RI-5`, Solar → VEU move, and page callouts), `ElectionCopy.astro`, `site/src/lib/election-copy.ts`, `site/scripts/check-election.mjs` wired into `npm run check`, checker bootstrap wiring in `EligibilityChecker.astro`, `docs/election/README.md`, unit tests `site/tests/unit/election-kit.test.ts`, and 4 throwaway-build preview screenshots in `docs/design/p47/`.
- **Byte-identical verification:** Confirmed **10/10 affected HTML pages byte-identical** (`TOTAL_DIFFS=0`) in `pending` mode. Switch remains `pending` (not flipped).

### Prompt 49 — Shepparton release, Towns A–Z index, Wave 5 plan, and internal link equity
- **Branch & commits:** `feat/p49-areas-towns-links` → merged at `c09f96f` (`261ede6`, `cb09dcf`, `1ef4fa3`, `cff0c7d`, `1c07163`).
- **Part A (Shepparton):** Released `/victoria/shepparton/` (row 48; sitemap 72 → 73) **with** Goulburn Murray Solar Savers verified live on `gmca.org.au` (27 Nov 2026 12:17 AEDT, citing `gmca-solar-savers` only; Greater Shepparton council's own page not cited). Rewrote copy to keep `check-overlap` vs `/victoria/ballarat/` at `0.2289` containment (`≤ 0.25`). Added `/victoria/shepparton/` to `seo-before.json`.
- **Part B (Towns A–Z):** Added zero-JS `TownsAzIndex.astro` to `/victoria/postcode/` (gzipped HTML `14,299 B` → `44,104 B`, delta `+29,805 B` / `+29.1 KB`, within 45 KB cap; Lighthouse mobile **95/100/100/100**). Added 22 real Victorian reduplicated place names (`Bet Bet`, `Lang Lang`, `Mitta Mitta`, etc.) to `site/scripts/text-allow.json` scoped to `/victoria/postcode/`.
- **Part C (Wave 5 plan):** Added `docs/wave5-regional-plan.md` covering the 8 named councils plus South Gippsland (>15k dwellings).
- **Part D (Inbound links):** Added contextual in-body links across 21 source pages so all 13 previously under-linked guides have 9–10 unique in-body source pages (`docs/review/inbound-links-before.csv` & `docs/review/inbound-links-after.csv`).

### Prompt 50 — Search-intent titles, descriptions, body sections, and prominent links
- **Branch & commits:** `feat/p50-seo-titles-intent` → merged at `23d3212` (`05bca6a`, `360d129`, `8c466cf`, `ae6da06`).
- **Part 0:** Fixed `extractMeta()` in `site/scripts/snapshot-seo.mjs` for apostrophes/quotes and repaired previously truncated descriptions in `docs/design/p42/seo-before.json`.
- **Part A:** Updated titles/descriptions on all 10 named URLs (with explicit `h1:` fields so zero H1s changed) and updated `seo-before.json` for Part A fields only.
- **Part B:** Added 5 search-intent body sections (`find-an-accredited-provider.mdx` "Finding an accredited provider near you", `air-conditioner-rebate.mdx` "Is there a rebate for a new gas heater?", `heat-pump-hot-water-size-guide.mdx`, `victoria.mdx`, `gas-hot-water-to-heat-pump.mdx`) and updated `energyvic-heating-cooling.yaml` (`checkedOn: 2026-11-27`).
- **Part C:** Added contextual links to `/victoria/ducted-gas-to-ducted-reverse-cycle/` (9 → 12 in-body sources; `/victoria/gas-hot-water-to-heat-pump/` 20 → 20; before/after CSVs `docs/review/inbound-links-p50-before.csv` & `after.csv`). Tightened mobile checker card padding in `site/src/styles/prose.css` so Step 1 stays inside the 375×812 viewport after the longer checker title wrapped breadcrumbs to 2 lines. Normalized `Checked <DATE>` in `p46-checker-cases.spec.ts`.

### Prompt 51 — Victorian energy concessions guide
- **Branch & commits:** `feat/p51-energy-concessions` → merged at `9f8515d` (`c861fc1`).
- **Part A verification table (all opened 27 Nov 2026):**

| Concession | Status | Official Source URL | Checked On | Amount Used / Reason |
|---|---|---|---|---|
| Annual Electricity Concession | Current | `https://services.dffh.vic.gov.au/annual-electricity-concession` | 2026-11-27 | `17.5%` (`vic-concession-electricity-rate`), excl. first `$171.60` (`vic-concession-electricity-excluded`) |
| Winter Gas Concession | Current | `https://services.dffh.vic.gov.au/winter-gas-concession` | 2026-11-27 | `17.5%` (`vic-concession-gas-rate`), excl. first `$62.40` (`vic-concession-gas-excluded`), 1 May–31 Oct |
| Excess Gas Concession | Current | `https://services.dffh.vic.gov.au/excess-gas-concession` | 2026-11-27 | `17.5%` above `$2,598.58` (`vic-concession-excess-gas-threshold`, 1 May–31 Oct 2026) |
| Excess Electricity Concession | Current | `https://services.dffh.vic.gov.au/excess-electricity-concession` | 2026-11-27 | No threshold dollar amount: DFFH page still quotes 2025–26 period (`1 Dec 2025`, `$4,038.82`); logged UNVERIFIED for 2026–27 |
| Non-Mains Energy Concession | Current | `https://services.dffh.vic.gov.au/non-mains-energy-concession` | 2026-11-27 | `$58 to $666` (`vic-concession-non-mains-range`, 2026 calendar year tiers) |
| Medical Cooling Concession | Current | `https://services.dffh.vic.gov.au/medical-cooling-concession` | 2026-11-27 | `17.5%` (`vic-concession-medical-cooling-rate`, 1 Nov–30 Apr, on top of AEC) |
| Life Support Concession | Current | `https://services.dffh.vic.gov.au/life-support-concession` | 2026-11-27 | Mains: `1,880 kWh/year` (470 kWh/qtr). Non-mains dollar amounts omitted (`$389`/`$560` still dated 2025–26; logged UNVERIFIED for 2026–27) |
| Utility Relief Grant Scheme (URGS) | Current | `https://services.dffh.vic.gov.au/utility-relief-grant-scheme` | 2026-11-27 | Up to `$650` per utility / 2 yrs (`vic-urgs-max-per-utility`) or up to `$1,300` single-source (`vic-urgs-max-single-source`) |
| Service to Property Charge Concession | Discontinued | `https://services.dffh.vic.gov.au/service-property-charge-concession` | 2026-11-27 | Omitted: returned HTTP 403 and absent from `services.dffh.vic.gov.au/energy` |
| Electricity Transfer Fee Waiver | Discontinued | `https://services.dffh.vic.gov.au/electricity-transfer-fee-waiver` | 2026-11-27 | Omitted: returned HTTP 403 and absent from `services.dffh.vic.gov.au/energy` |

- **Concessions Information Line:** Confirmed `1800 658 521` (no conflicting number on site).
- **EWOV (`ewov-concessions`):** Verified live at `https://www.ewov.com.au/fact-sheets/concessions-and-grants` (`1800 500 509`, 12-month backdating).
- **Retailers:** Verified Origin, AGL, and EnergyAustralia apply Victorian concessions; included one plain sentence with no links or comparison.
- **Part C H1 wrap check:** The 68-char candidate H1 wrapped to **5 lines at 375px** (> 3 lines), so per Part C rule we used `Victorian Energy Concessions for Card Holders` (45 chars).
- **Overlap numbers:** `lpg-homes` containment `0.0012` (Jaccard `0.0005`), `gas-vs-heat-pump-running-costs` containment `0.0182` (Jaccard `0.0038`), `renters` containment `0.0048` (Jaccard `0.0012`).
- **Part D links:** Added contextual link from `/victoria/lpg-homes/` (the other 3 named pages already linked to `/victoria/concession-card-holders/`), added `concession-card-holders` to checker `linkCatalog` and residential non-landlord secondary CTAs (updated `p46-checker-cases.spec.ts` for the intentional link addition on the 12 residential non-landlord cases).

### Prompt 52 — Benalla, Moira, and Surf Coast area pages + `TownsCovered`
- **Branch & commits:** `feat/p52-regional-town-pages` → merged at `7145292` (`7206cb5`).
- **New URL-map rows:** Rows **75** (`/victoria/benalla/`), **76** (`/victoria/moira/`), and **77** (`/victoria/surf-coast/`, matching `docs/wave5-regional-plan.md`); `enabledRows` updated to `"1-72,74-77"`.
- **Verification summary per council (5 verified local facts each, ≥ 3 non-Table-A):**
  - **Benalla (`/victoria/benalla/`):** 6 postcodes (5 residential + PO-box `3671`), 7,066 dwellings; Regional, Cold, HPZ 4; only `3672` has mains gas (5/6 off-gas); ABCB NCC Zone 6; Hume provider counts; GMCA member but **not** in Goulburn Murray Solar Savers (`councilPrograms: []`).
  - **Moira (`/victoria/moira/`):** 13 postcodes (12 residential + PO-box `3643`), 14,720 dwellings; Regional, Cold, HPZ 4; 6 gas / 7 off-gas; ABCB NCC Zone 4 (Cobram, Yarrawonga); Hume provider counts; GMCA member but **not** in Goulburn Murray Solar Savers (`councilPrograms: []`).
  - **Surf Coast (`/victoria/surf-coast/`):** 8 residential postcodes (incl. `3221` 68% Surf Coast / 32% Greater Geelong), 20,302 dwellings; Regional, **Mild**, HPZ 4; 4 gas / 4 off-gas; ABCB NCC Zone 6 (Torquay, Lorne); Regional + Mild insulation estimate (`vic-veu-insulation-est-regional-mild`); Geelong Sustainability **Electric Homes Program 2026–27** (`status: open`, re-checked 27 Nov 2026).
- **Checker & footer:** Added `"Benalla"`, `"Moira"`, `"Surf Coast"` to `specificLgaAreaUrls`; updated `site.spec.ts` footer counts (10 regional / 24 total).
- **Inbound links:** **9** in-body sources each for `/victoria/benalla/`, `/victoria/moira/`, and `/victoria/surf-coast/` (exceeding the ≥ 6 requirement).
- **Part D (`TownsCovered.astro`):** Added server-rendered, zero-JS "Towns and suburbs covered" to `AreaLayout.astro`, skipping PO-box/0-dwelling postcodes (`3671`, `3643`), using `<details>` for lists > 35 localities, and applying the approved metro-hub fallback (excluding postcodes already covered by a specific enabled council/corridor page and linking to those council pages directly).
- **Overlap & locality checks:** Highest pair `/victoria/benalla/ <-> /victoria/moira/` Jaccard `0.1142`, Containment `0.2082` (`≤ 0.25`); `/victoria/melbourne-east/ <-> /victoria/yarra-ranges/` Containment `0.1782`. Confirmed `Kangaroo Flat`, `Maiden Gully`, `Kennington` (Bendigo), `Torquay` (Surf Coast), and `Cobram`, `Yarrawonga` (Moira) in static HTML.

### Prompt 53 — "Is it really free?" myth-busters, VEET history, and glazing intro
- **Branch & commits:** `feat/p53-is-it-free` → merged at `bac6526` (`fd34a5d`).
- **SEO guard:** **Zero** SEO-field changes; `check-seo-unchanged` passed with zero baseline edits.
- **Sections added:**
  - `/victoria/veu-scams-cold-calls/`: H2 `"'Free' upgrade offers: what's real?"` with 5 sourced VEU minimum co-payment figures (`vic-veu-spec-v25`, `energyvic-hot-water`), cold-call ban reminder, and accredited provider check (`hero: false` set).
  - `/victoria/heat-pump-rebate/`: H2 `"Can I get a heat pump hot water system for free?"` citing `vic-veu-hw-min-contribution` and linking to Part A.
  - `/victoria/draught-proofing-rebate/`: H2 `"Are free door seals or draught proofing real?"` linking to Part A (no unverified weather-sealing dollar co-payment added).
  - `/victoria/business-led-lighting/`: H2 `"Is there a free LED lighting upgrade for businesses?"` linking to Part A (no unverified commercial lighting dollar co-payment added).
  - `/victoria/air-conditioner-rebate/`: One natural sentence in existing body linking to Part A (no new heading added).
  - `/victoria/what-is-a-veec/`: Added VEET (*Victorian Energy Efficiency Target Act 2007*) history citing `esc-veu-legislation`.
  - `/victoria/other-veu-discounts/`: Added `"double glazing"` naturally into the first body paragraph under the first H2.
- **VESI finding:** No official ESC or Energy Victoria page confirmed the acronym **"VESI"** ("Victorian Energy Saver Incentive") for VEU on 27 Nov 2026 (in Victoria "VESI" primarily refers to electrical safety training, while third-party blogs use "Energy Saver Incentive"). Per Part C §1, **"VESI" was left out** and only **VEET** was included.

---

## 3. Consolidated SEO-Field Changes (`docs/design/p42/seo-before.json`)

*(Note: Prompt 50 Part 0 also repaired 8 existing `seo-before.json` descriptions that had been truncated at the first apostrophe by the pre-existing regex bug in `snapshot-seo.mjs` — those 8 pages had zero HTML changes.)*

| URL | Field | Before (chars) | After (chars) | Prompt |
|---|---|---|---|---|
| `/` | `title` / `ogTitle` | `Victoria Home Energy Rebates: 2026 VEU Guide` (44) | `Victoria Energy Rebates for Homes & Businesses (2026)` (53) | 46 |
| `/` | `h1` | `Victoria Home Energy Rebates: 2026 VEU Guide` (44) | `Energy Upgrade Discounts for Victorian Homes & Businesses` (57) | 46 |
| `/victoria/` | `title` / `ogTitle` | `Victorian Home Energy Rebates and Discounts (2026)` (50) | `Victorian Energy Upgrades (VEU) Rebates: 2026 Guide` (51) | 50 |
| `/victoria/` | `description` | *(truncated at apostrophe in old baseline)* | `Every Victorian Energy Upgrades (VEU) discount in one guide: heating, cooling, hot water, insulation, appliances and business upgrades, with sources.` (149) | 50 |
| `/victoria/eligibility-checker/` | `title` / `ogTitle` | `Victoria Rebate Eligibility Checker \| Household Rebates` (55) | `VEU Rebate Checker: Indicative Discounts by Postcode` (52) | 50 |
| `/victoria/eligibility-checker/` | `description` | `Check Victorian home and business eligibility across VEU discounts, Solar Homes rebates and the federal battery discount by postcode.` (133) | `Answer a few quick questions to see which VEU discounts, Solar Homes rebates and federal battery discounts may apply to your Victorian home or business.` (152) | 50 |
| `/victoria/heat-pump-rebate/` | `title` / `ogTitle` | `Heat Pump Rebate Victoria: 2026 Hot Water Guide` (47) | `Heat Pump Hot Water Rebate Victoria: 2026 VEU Guide` (51) | 50 |
| `/victoria/air-conditioner-rebate/` | `title` / `ogTitle` | `Air Conditioner Rebate Victoria: 2026 VEU Guide` (47) | `Heating & Air Conditioner Rebate Victoria (VEU 2026)` (52) | 50 |
| `/victoria/air-conditioner-rebate/` | `description` | `Compare Victorian Energy Upgrades (VEU) reverse-cycle air conditioner discounts by scenario, from single splits to ducted gas heater replacements.` (146) | `Indicative VEU discounts when you replace a gas or electric heater with a split or ducted reverse-cycle system, plus co-payment rules. Check by postcode.` (153) | 50 |
| `/victoria/ducted-gas-to-ducted-reverse-cycle/` | `title` / `ogTitle` | `Ducted Gas to Ducted Reverse Cycle Rebate Victoria` (50) | `Ducted Heating Rebate Victoria: Gas to Reverse Cycle` (52) | 50 |
| `/victoria/find-an-accredited-provider/` | `title` / `ogTitle` | `How to Find a VEU Accredited Provider in Victoria` (49) | `VEU Accredited Providers: How to Find and Check One` (51) | 50 |
| `/victoria/find-an-accredited-provider/` | `description` | `How to check genuine Victorian Energy Upgrades (VEU) accredited providers in your region, how installers partner with providers, and Easy Electric SEC.` (151) | `Use the official list to find VEU accredited providers and approved installers in your region, check their accreditation, and spot cold-call red flags.` (151) | 50 |
| `/victoria/heat-pump-hot-water-size-guide/` | `title` / `ogTitle` | `Heat Pump Hot Water Size Guide Victoria (Litres)` (48) | `What Size Heat Pump Hot Water System Do I Need? (Vic)` (53) | 50 |
| `/victoria/heat-pump-hot-water-size-guide/` | `description` | *(truncated at apostrophe in old baseline)* | `Find the right heat pump hot water tank size in litres for your household, using Energy Victoria's bedroom guide, plus when to size up in cold areas.` (149) | 50 |
| `/victoria/business-energy-upgrades/` | `title` / `ogTitle` | `Victorian Business Energy Upgrades (VEU) Guide (2026)` (53) | `Business Energy Rebates Victoria: VEU Discounts (2026)` (54) | 50 |
| `/victoria/business-energy-upgrades/` | `description` | `Indicative VEU discounts for Victorian businesses across commercial HVAC, LED lighting, cold rooms, solar PV, hot water, motors, and custom upgrades.` (149) | `Indicative VEU discounts for Victorian businesses: commercial heating and cooling, LED lighting, cold rooms, hot water and motors. Check your business.` (151) | 50 |
| `/victoria/melbourne-north/` | `description` | *(truncated at apostrophe in old baseline)* | `VEU discounts and council energy programs in Hume, Whittlesea, Darebin, Banyule, Merri-bek, Nillumbik and Mitchell, with checks by postcode.` (140) | 50 |
| `/victoria/melbourne-south-east/` | `title` / `ogTitle` | `Melbourne South-East Energy Rebates \| Household Rebates` (55) | `South-East Melbourne Energy Rebates: Casey to Frankston` (55) | 50 |
| `/victoria/melbourne-south-east/` | `description` | `VEU discounts and council rebates across 67 south-east Melbourne postcodes: Pakenham metro status, Casey DIY rebate, Kingston, and Koo Wee Rup cold.` (148) | `VEU discounts and council energy programs across Casey, Cardinia, Greater Dandenong, Kingston, Frankston and the Mornington Peninsula, by postcode.` (147) | 50 |
| `/victoria/concession-card-holders/` | `title` / `ogTitle` | `Energy Rebates for Concession Card Holders in Victoria` (54) | `Victorian Energy Concessions & Rebates for Card Holders` (55) | 51 |
| `/victoria/concession-card-holders/` | `description` | `Victorian energy concessions and VEU discounts for Pensioner, Health Care, and DVA Gold card holders, plus the free Energy Assistance Program.` (142) | `Winter gas, non-mains and excess gas concessions, how to apply through your retailer, and VEU discounts for Pensioner, Health Care and DVA card holders.` (152) | 51 |
| `/victoria/concession-card-holders/` | `h1` | `Energy Rebates for Concession Card Holders in Victoria` (54) | `Victorian Energy Concessions for Card Holders` (45) | 51 |

---

## 4. New URLs & Sitemap / `llms.txt` Counts

- **Start of chain (`main` at `0963b02`):** Sitemap **72** URLs · `llms.txt` **72** URLs
- **End of chain (`release/p46-53` at `bac6526`):** Sitemap **76** URLs · `llms.txt` **76** URLs (**+4** new indexable URLs)

| URL | Map Row | Prompt | Title (chars) | H1 |
|---|---:|---:|---|---|
| `/victoria/shepparton/` | 48 | 49 | `Shepparton Energy Rebates & VEU Guide \| Household Rebates` (57) | `Shepparton Energy Rebates & VEU Guide` |
| `/victoria/benalla/` | 75 | 52 | `Benalla Energy Rebates: VEU, Heat Pumps & LPG Homes` (51) | `What Energy Rebates Apply in Benalla and Surrounds?` |
| `/victoria/moira/` | 76 | 52 | `Cobram, Yarrawonga & Numurkah Energy Rebates (Moira)` (52) | `What Energy Rebates Apply in Cobram, Yarrawonga and Moira Shire?` |
| `/victoria/surf-coast/` | 77 | 52 | `Torquay & Surf Coast Energy Rebates: VEU Guide` (46) | `What Energy Rebates Apply in Torquay and the Surf Coast?` |

---

## 5. Everything Skipped or Left Out (and Why)

1. **Prompt 48 (`prompts/48-waitlist-and-checker-events.md`):** Excluded from this chain by design (adds personal-data store and API routes; runs separately afterwards).
2. **Prompt 54 & Prompt 47 election switch:** Held until the 30 Nov–5 Dec 2026 post-election re-check (`electionWatch.outcome` remains `"pending"`).
3. **Service to Property Charge Concession & Electricity Transfer Fee Waiver (Prompt 51):** Both DFFH URLs returned HTTP 403 Forbidden on 27 Nov 2026 and are absent from `https://services.dffh.vic.gov.au/energy` (discontinued); omitted from page copy.
4. **2026–27 Excess Electricity Concession threshold & Non-Mains Life Support dollar amounts (Prompt 51):** Official DFFH pages on 27 Nov 2026 still display 2025–26 figures (`$4,038.82` from 1 Dec 2025; `$389`/`$560` for 2025–26). Per Prompt 51's current-year rule, both concessions are described without those older-year dollar amounts and logged under UNVERIFIED in `docs/expansion-log.md`.
5. **Weather sealing & business LED lighting co-payment dollar figures (Prompt 53):** No statutory minimum co-payment dollar figure is listed for weather sealing or commercial LED lighting on official Energy Victoria / ESC pages; described accurately as quote discounts without inventing a dollar figure.
6. **"VESI" acronym (Prompt 53):** No official ESC or Energy Victoria page confirmed "VESI" ("Victorian Energy Saver Incentive") on 27 Nov 2026; omitted from `/victoria/what-is-a-veec/` (only statutory **VEET** included).
7. **Benalla & Moira council programs (Prompt 52):** Both councils are GMCA members, **not** participants in Goulburn Murray Solar Savers (`gmca.org.au` checked 27 Nov 2026); no unverified council rebate claimed.

---

## 6. Open Questions for Guri (Updated 29 Nov 2026)

1. **Homepage H1 (Prompt 46):** ~~Happy to keep?~~ **RESOLVED (29 Nov 2026):** Guri accepted `Energy Upgrade Discounts for Victorian Homes & Businesses`.
2. **Concession page H1 (Prompt 51):** ~~Happy to keep?~~ **RESOLVED (29 Nov 2026):** Guri accepted `Victorian Energy Concessions for Card Holders`.
3. **Post-election re-check (30 Nov–5 Dec 2026):** After 1 Dec 2026, re-check DFFH's Excess Electricity Concession threshold and Non-Mains Life Support amounts alongside Prompt 47's election switch and Prompt 54.
4. **Prompt 48:** Ready to run on its own branch after `release/p46-53` is reviewed and merged to `main`.

---

## Fix: GMCA Solar Savers ended (29 Nov 2026)

- **Branch & commits:** `fix/gmca-solar-savers-ended` commit `276f9a1` → merged `--no-ff` into `release/p46-53` at `1ae3975`.
- **Source verified (29 Nov 2026):** Re-opened `https://www.gmca.org.au/goulburn-murray-solar-savers.html` (HTTP 200), which states: *"Seven of our Alliance members were involved in our 2 year trial electrification program, Goulburn Murray Solar Savers... The trial finalised with in July 2026."* Logged in `docs/expansion-log.md`; updated `site/src/content/sources/gmca-solar-savers.yaml` (`url`, `title`, `notes`, `checkedOn: 2026-11-29`).
- **`site/src/data/council-programs.json` change:** `gmca-solar-savers` changed from `status: "open"` (`statusCheckedOn: "2026-11-15"`) → `status: "closed"`, `statusNote: "Two-year GMCA trial across seven councils; finished July 2026 (GMCA)."`, `statusCheckedOn: "2026-11-29"`.
- **Rewritten copy (all present-tense/active claims removed or rewritten to past tense):** `shepparton.mdx`, `mitchell.mdx`, `melbourne-north.mdx`, `benalla.mdx`, `moira.mdx`, `get-off-gas-planner.mdx`, `shepparton-solar-savers-gmca.yaml`, `mitchell-is-solar-savers-available.yaml`, `melbourne-north-open-council-programs.yaml`, `benalla-council-rebates-gmca.yaml`, `docs/url-map.csv` (re-imported to `site/src/data/url-map.json`), and `CHANGELOG.md`.
- **Shepparton `localFacts` count:** **5** verified facts (retained 5 by updating the GMCA Solar Savers fact to past tense citing `gmca-solar-savers`).
- **SEO baseline (`docs/design/p42/seo-before.json`) — ONLY these two descriptions changed:**
  - `/victoria/mitchell/` `description`:
    - Before (139 chars): `VEU discounts and Solar Savers in Mitchell Shire: Wallan and Beveridge estate rules, Kilmore and Seymour cold insulation, and off-gas towns.`
    - After (146 chars): `VEU discounts in Mitchell Shire: Wallan and Beveridge 2-year estate rules, Kilmore and Seymour cold ceiling insulation, and six off-gas postcodes.`
  - `/victoria/shepparton/` `description`:
    - Before (146 chars): `Greater Shepparton VEU ceiling insulation, reverse-cycle cooling, and hot water discounts, Hume provider counts, and Goulburn Murray Solar Savers.`
    - After (148 chars): `Greater Shepparton VEU ceiling insulation, reverse-cycle cooling, and hot water discounts across 13 postcodes, plus Hume accredited provider counts.`
- **Verification (`fix/gmca-solar-savers-ended`):** `npm --workspace=site run import:urlmap` OK (77 rows, 0 errors); `npm run build` OK; `npm run check` OK (`check-council-status`, `check-seo-unchanged`, `check-overlap`, `check-copy`, `check-faqs`, `check-text`, `check-links`, `astro check` 0 errors); Vitest **100/100** site + **15/15** api; Playwright **45/45** passed (including axe).

---

## 7. After Merge to `main` (For Later — Do Not Run Yet)

Once Claude has reviewed `release/p46-53` and Guri approves merging into `main`:

```bash
git checkout main
git merge --no-ff release/p46-53 -m "Merge release/p46-53 (prompts 46, 47, 49, 50, 51, 52, 53)"
git push origin main
INDEXNOW=1 ./ops/deploy-site.sh
```

**Top 10 URLs to request indexing in Google Search Console (most important first):**
1. `https://householdrebates.com.au/victoria/concession-card-holders/` *(major concessions guide expansion + new title/description)*
2. `https://householdrebates.com.au/victoria/benalla/` *(new regional page)*
3. `https://householdrebates.com.au/victoria/moira/` *(new regional page)*
4. `https://householdrebates.com.au/victoria/surf-coast/` *(new regional page)*
5. `https://householdrebates.com.au/victoria/shepparton/` *(newly released regional page)*
6. `https://householdrebates.com.au/` *(updated title, H1, home/business framing)*
7. `https://householdrebates.com.au/victoria/eligibility-checker/` *(updated title/description)*
8. `https://householdrebates.com.au/victoria/postcode/` *(new server-rendered towns A–Z index)*
9. `https://householdrebates.com.au/victoria/air-conditioner-rebate/` *(updated title/description + gas-heater section)*
10. `https://householdrebates.com.au/victoria/veu-scams-cold-calls/` *(new "'Free' upgrade offers: what's real?" explainer)*
