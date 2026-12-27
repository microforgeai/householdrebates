# Changelog

One entry per day of releases, newest first. Big releases also get a dated change record in [`docs/`](docs/). Prompt numbers refer to [`prompts/`](prompts/).

## How to add an entry

- Add a dated heading (or extend today's) with the release ID if it was deployed.
- One line per change, starting with a type: **Added**, **Changed**, **Fixed**, **Ops**, **Docs**. Reference the commit or prompt.
- Link the change record when there is one.

---

## 27 Dec 2026

- **Added:** Redesigned homepage, header, and footer (`feat/p55-homepage-redesign`): self-hosted Latin-subset **Gabarito** (700) and **Figtree** (400/600) WOFF2 fonts (40 KB total, OFL licensed), fixed deep green `#084237` / eucalyptus `#0d5c4d` / mint `#58d5ba` tokens, zero-JS CSS radio-button cutaway house with 8 keyboard-accessible upgrade pins, grouped upgrade rows, numbered How It Works + written quote slip, full-width eucalyptus gas-rule band (using Prompt 56 live revoked copy), and `check-url-lock.mjs` locking all 77 sitemap URLs and 50 homepage links. (prompt 55)
- **Fixed:** Updated gas replacement rule copy across the four primary gas pages, the eligibility checker (`RW-8`, `RH-9`, `RI-5`), secondary guides, area pages, FAQs, `tools.ts`, `urls.ts`, and `llms.txt` to reflect the 22 December 2026 revocation of the *Building and Plumbing Amendment Regulations 2025* (existing homes can choose gas or electric; new homes without a planning permit can connect to gas; planning-scheme bans remain pending amendment; rental standards still listed by Energy Victoria). (prompt 56)
- **Changed:** Retired the election-watch notice across all pages and the checker; modelled the mixed outcome in `rule-status.json`, `check-election.mjs`, and `check-rule-status.mjs` (full-HTML + embedded JSON + schema scan); forbade `getElectionCopyText()` from returning `pending` text for `mixed`. (prompt 56)
- **Fixed:** Corrected December work pre-release items: removed broken AgenorIT URL from `sameAs`, replaced battery 2030 row with plain 31 Dec 2029 end date and updated DCCEEW date to 15 Dec 2026, retired Boroondara amount and switched status to `unverified`, closed On-Farm demonstration grant, removed finished Macedon Ranges bulk-buy notices, and updated overdue `reviewBy` dates. (prompt 56)
- **Added:** Published `/about/gurinder-singh/` author profile with `ImageObject`/`Person` schema (77 sitemap URLs total). (prompt 56)
- **Test:** Updated 11 Playwright assertions for the retired election notice and added built-checker `RW-8` + owner-occupier/rental browser flow tests. (prompt 56)

## 30 Nov 2026

- **Changed:** Updated four source records (`energyvic-caretaker-banner.yaml` post-election caretaker banner wording, `cav-min-energy-standards.yaml` `pageLastUpdated: 2026-11-27`, `bpc-plumbing-compliance.yaml` BPC URL + `vic-plumbing-cert-threshold` `checkedOn: 2026-11-30`, and `premier-latrobe-pilot.yaml` caretaker redirect note) and updated the Shepparton row note in `docs/url-map.csv`. (fix/sources-2026-11-30)

## 29 Nov 2026

- **Fixed:** Updated Goulburn Murray Solar Savers to `status: "closed"` across `council-programs.json`, `gmca-solar-savers.yaml` (now pointing to `gmca.org.au/goulburn-murray-solar-savers.html`), Shepparton, Mitchell, Melbourne North, Benalla, Moira, `get-off-gas-planner.mdx`, FAQs, and `docs/url-map.csv` after verifying GMCA's page states the two-year trial finalised in July 2026; updated `/victoria/mitchell/` and `/victoria/shepparton/` meta descriptions in `seo-before.json`. (fix/gmca-solar-savers-ended)

## 27 Nov 2026

- **Added:** Added central `"'Free' upgrade offers: what's real?"` explainer on `/victoria/veu-scams-cold-calls/` with sourced VEU minimum co-payments, short myth-buster answers on `/victoria/heat-pump-rebate/`, `/victoria/draught-proofing-rebate/`, `/victoria/business-led-lighting/`, and `/victoria/air-conditioner-rebate/`, VEET history note on `/victoria/what-is-a-veec/` (omitting "VESI" as unconfirmed on official ESC/Energy Victoria pages), and natural `"double glazing"` mention in the first body paragraph of `/victoria/other-veu-discounts/` with zero SEO-field changes. (prompt 53)
- **Added:** Built three new regional area pages (`/victoria/benalla/` row 75, `/victoria/moira/` row 76, `/victoria/surf-coast/` row 77; sitemap 73 → 76 URLs) with 5 verified local facts and 3 unique canonical FAQs each, added checker `specificLgaAreaUrls` entries and 6+ in-body inbound links each, and added server-rendered `TownsCovered.astro` ("Towns and suburbs covered") to `AreaLayout.astro` (with metro-hub council deduplication to keep overlap ≤ 0.25). (prompt 52)
- **Changed:** Expanded `/victoria/concession-card-holders/` into a full Victorian energy concessions guide backed by live DFFH and EWOV sources (checked 27 Nov 2026), added 7 new official source files and 5 current-year concession figures (`vic-concession-excess-gas-threshold`, `vic-concession-non-mains-range`, `vic-concession-medical-cooling-rate`, `vic-urgs-max-per-utility`, `vic-urgs-max-single-source`), updated `/victoria/concession-card-holders/` SEO fields in `seo-before.json`, added contextual link from `/victoria/lpg-homes/`, and wired `concession-card-holders` into the eligibility checker result links. (prompt 51)
- **Fixed:** Fixed `extractMeta()` in `site/scripts/snapshot-seo.mjs` so meta descriptions containing apostrophes or quotes are captured in full, and regenerated `docs/design/p42/seo-before.json` for previously truncated entries. (prompt 50 Part 0)
- **Changed:** Updated SEO titles and meta descriptions on 10 named pages for search intent (preserving every H1 with explicit `h1:` fields), added 5 search-intent body sections (including "Finding an accredited provider near you" and "Is there a rebate for a new gas heater?"), and strengthened `[data-body]` links to `/victoria/gas-hot-water-to-heat-pump/` and `/victoria/ducted-gas-to-ducted-reverse-cycle/` with prominent top links and before/after CSVs. (prompt 50)

- **Added:** Released `/victoria/shepparton/` (row 48, sitemap 72 → 73 URLs) with GMCA-verified Goulburn Murray Solar Savers (`gmca-solar-savers` only), added server-rendered Victorian towns A–Z index on `/victoria/postcode/` (`+29.1 KB` gz, Lighthouse 95/100/100/100), documented Wave 5 regional councils plan (`docs/wave5-regional-plan.md`), and strengthened contextual in-body internal links to all 13 under-linked guides (all ≥ 9 unique in-body source pages; before/after CSVs in `docs/review/`). (prompt 49)

- **Added:** Election-day copy kit behind a single `electionWatch.outcome` switch (`pending` default | `kept` | `under-review`) in `rule-status.json` + `election-copy.json` (11 surfaces including checker rules `RW-8`, `RH-9`, `RI-5` and Solar → VEU move), `ElectionCopy.astro`, `check-election.mjs` build guard, `docs/election/README.md` runbook, unit tests (`election-kit.test.ts`), and throwaway-build preview screenshots in `docs/design/p47/`. Byte-identical in `pending` mode. (prompt 47)

- **Changed:** Updated homepage (`/`) title, H1, hero lead, audience buttons ("For my home" / "For my business" via zero-JS `#a=` links), and promoted the "Business upgrades" card to 2nd with the sourced 56 kW ducted business figure (`vic-veu-biz-rcac-ducted-gas-56kw`). Updated `/` SEO baseline (`title`, `h1`, `ogTitle` only). (prompt 46 Part A)
- **Fixed:** Reworded the 1 July 2027 Solar Homes → VEU move from "currently legislated" to "the Victorian Government's announcement of 17 October 2026" across `solar-panel-rebate.mdx`, `veu-vs-solar-homes.mdx`, and `victoria.mdx`, citing `solarvic-pv-into-veu` (re-checked 27 Nov 2026). (prompt 46 Part B)
- **Fixed:** Omitted combined VEU + Solar Homes hot water figures when no VEU hot water line (`RW-1`–`RW-4`) is Likely (fixing `T4_3515_solstice`), set `RD-1` to `Possibly` when `R4=other-not-sure` (C1), added single-split co-payment alongside multi-split co-payment on `RH-3` (C3), and removed duplicate `RD-2` safety note inside `RD-1` (C4). (prompt 46 Parts C–D)
- **Added:** 16-case Playwright regression suite (`site/tests/e2e/p46-checker-cases.spec.ts`) comparing against `docs/review/2026-11-16/live-checker-tests-2026-11-16.json`. (prompt 46 Part E)
- **Fixed:** Unified page-level "Figures checked" dates (`HomeLayout`, `GuideLayout`, `AreaLayout`) to the oldest figure `checkedOn` date on each page, and replaced all inline `style=""` attributes across 7 components/layouts with CSP-safe CSS classes (`0` inline styles in `site/dist`). (prompt 46 Part F)

- **Changed:** Switched the second sentence of `IndependenceNotice.astro` on `SITE.flags.leadsEnabled` (Option B leads-off wording today so no page claims installers currently pay us while `PUBLIC_LEADS_ENABLED=false`, automatically reverting to the reviewed leads-on wording when enabled), and updated `about.mdx` ("Lead fee" bullet and `/about/` meta description + `seo-before.json` baseline, Part D) and `privacy.mdx` §1 (`version: 2026-11-27-v3`) to future/conditional tense. (prompt 45)
- **Changed:** Marked Hostinger Mail as our planned email service provider in `privacy.mdx` §§4 and 8 while the alerts provider checklist item remains open (keeping France and Germany). (prompt 45)
- **Added:** Unit test (`site/tests/unit/independence-notice.test.ts`) verifying both leads-off and leads-on independence notice variants, and updated Playwright phone layout assertions in `p42-ui-refresh.spec.ts`. (prompt 45)
- **Docs:** Added Australian Consumer Law accuracy item for both independence notice variants and the `privacy.mdx` §1 change to `docs/lawyer-pack.md`, and added the matching go-live checklist item in `docs/CHECKLIST.md`. (prompt 45)

## 15 Nov 2026

**Live release:** `20261115-1824-9d28847` (earlier today: `20261115-1813-bf48a62`, `20261115-1706-74a98be`, `20261115-1649-5c0c3a3`). Full details: [change record, 15 Nov 2026](docs/change-record-2026-11-15.md).

- **Changed:** Unified the brand mark across `Header.astro` (`.site-brand__mark`) and all five Open Graph share images (`site/public/og/*.png`) to match the house mark in `favicon.svg` (alongside multi-size `favicon.ico` and `apple-touch-icon.png` in `9d28847`), and pruned merged local branches. (prompt 44)

- **Ops:** Added weekly cookieless GoAccess + AI log reporting (`ops/weekly-report.sh`, `ops/systemd/hr-report.service`, `ops/systemd/hr-report.timer`) writing IP-free (`--ignore-panel=HOSTS --anonymize-ip`) mode-`0750` HTML + text reports to `/var/lib/householdrebates/reports/<YYYY-Www>/` (`root:hr-reports`, 12-week retention), plus a `301` `/sitemap.xml` → `/sitemap-index.xml` redirect in `redirects.json` / `householdrebates-redirects.conf`. (prompt 43)
- **Changed:** Lazy-loaded checker result evaluation and view (`CheckerResult.tsx`), cutting `Checker+shared` initial JS from `15,278 B` to `8,198 B` gzipped (`7,162 B` headroom under the `15,360 B` cap). (prompt 43 B)
- **Changed:** Placed the single `VeuFlowDiagram` DOM node into the desktop homepage hero right column via CSS Grid (`>= 1024px`) while keeping it in "How it works" on phones, and updated desktop header short labels to `AC Rebate` and `Heat Pump Rebate`. (prompt 43 C)
- **Changed:** Clean "Apple-style" UI refresh. Fluid type scale, full dark mode, slim sticky header with a no-JS mobile menu, and a new homepage with a postcode-first hero, trust chips, upgrade cards with icons, and two diagrams. Tool-first layout on the checker and tool pages. FAQs as accordions, and a sticky mobile CTA on guide and area pages. The homepage on a phone went from 22 screens to 7.8. (prompt 42 B–F, `5c0c3a3`)
- **Fixed:** Missing share image (`og-default.png` 404), replaced with 5 per-section images. (prompt 42 A, `3e0fef6`)
- **Added:** `check-seo-unchanged` build guard: titles, descriptions, canonicals, H1s and schema types are locked for all 72 URLs. (`3e0fef6`)
- **Added:** IndexNow key and opt-in ping (`INDEXNOW=1 ./ops/deploy-site.sh`). 72 URLs submitted (HTTP 202). (`3e0fef6`)
- **Ops:** HSTS raised to 1 year, in the repo and on the server. (`3e0fef6`)
- **Ops:** Deploy and rollback scripts default to the `hostinger-vps` SSH alias. The API deploy passes its host to rollback. (`74a98be`)
- **Docs:** Search Console and Bing setup guide (`docs/launch/search-console-setup.md`). New root README, CHANGELOG, and the prompt-pack index moved to `prompts/README.md`.
- **Changed:** Legal review fixes #1–#28 (prompt 40, `48147b0`) and confirmed operator facts for the info-only release (prompt 41, `07764cc`).
- **Added:** North-west corridor, Macedon Ranges, Mitchell, Latrobe Valley, Mildura, metro hubs, inner-Melbourne rescope, internal links, areas footer, LPG homes page. (prompts 33, 37–39)
- **Ops:** nginx 1.24 http2 syntax, redirects snippet, deploy smoke-check fix, hardened `.gitignore`, project wiki home (`docs/README.md`).

## 14 Nov 2026

- **Added:** 74-URL pack import and corrections (prompt 34). Election notice and "currently legislated" wording (24). Labelled headline figures (25). Text checks (26). One canonical page per FAQ plus an overlap check (27).
- **Added:** Spec-driven eligibility checker engine and cascade UI (35a, 35b). Postcode lookup page (36). Business hub and 4 business pages (28).
- **Added:** Rule-change email alerts back end and sign-up, flags off (29a, 29b). Battery, solar and other-VEU program pages (30). Help in your language (31). Author/reviewer schema, author page hidden until a bio exists (32).

## 13 Nov 2026

- **Added:** Initial build: Astro site, content collections, eligibility checker, lead API (off), ops configs. Pages, upgrade guides, question pages, audience pages, tools, and location pages for Waves 1–3 (prompts 00–21).
- **Fixed:** 30 Sep 2026 co-payments, Solar Homes caps, reg 45E exemptions, sources (prompt 15).
