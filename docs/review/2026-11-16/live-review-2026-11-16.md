# Household Rebates: live site review against the business plan

**Site:** https://householdrebates.com.au (went live 15 Nov 2026, info-only)
**Reviewed:** Mon 16 Nov 2026, 15:12–15:50 AEDT (UTC+11), by Venture Architect
**Inputs:** url-map.csv (74 planned), eligibility-checker-spec.md, business-review-2026-11-14.md, legal-review-2026-11-15.md, postcodes.csv, nsw/
**Evidence files:** `live-crawl-2026-11-16.json` (72 URLs, per-URL fields), `live-checker-tests-2026-11-16.json` (16 checker runs, full result text)
**Method:** I crawled the sitemap at about 1 request per second. I ran the live checker in headless Chrome using its own share-link state (`#a=…`), downloaded the live postcode data file and checked it against `postcodes.csv`, and parsed every postcode table on the area pages. I checked figures against official pages fetched today (Energy Victoria, Solar Victoria, DCCEEW, CER, VEU Specifications v25.0 PDF). Lighthouse was run as a lab test from the box. The PageSpeed Insights API was over its free daily quota.

**Overall verdict: aligned on content, trust and accuracy, but not yet on money.** The site is the "independent energy-upgrade guide for homes and small businesses" the plan asked for, and its facts are right. But it captures no demand, measures nothing, and its banner says installers pay us when none do yet.

---

## 1. Scorecard

| Area | Rating | Reason |
|---|---|---|
| **Customer** | 🟠 Amber | Homes see what to do within 5 seconds (postcode box → checker). Businesses don't: the hero text, H1 and title only say "households". The business path is real, though: checker step 1 is Residential/Business, there are 24 business rule lines, a business hub (2,788 words), 4 business pages and a "Business" nav item. |
| **Area** | 🟠 Amber | Facts are 100% correct. All 719 postcodes in the live data file match `postcodes.csv`, and all 468 postcode-table rows on area pages are correct. Diggers Rest, Sunbury, Gisborne, Bendigo, Ballarat and Geelong are all covered. Gaps: Shepparton (planned) is missing, there are no pages for Wodonga, Warrnambool, Traralgon, Bass Coast or East Gippsland, and town names aren't in the HTML of the postcode page, so "Wodonga energy rebate" can't be matched. |
| **Money** | 🔴 Red | No revenue path or demand capture is live: no email capture, no affiliate links, no quote form. That's deliberate, but there's also **no on-site analytics**, so the plan's funnel assumptions (15% start the checker, 60% finish) can't be tested. Search Console is DNS-verified (good). |
| **Trust** | 🟠 Amber | Strong overall: "Not a government website" on every page, sources and check dates beside each figure, election notice, Malaysia server disclosed, forms marked as awaiting legal review. Two problems. The site-wide banner says *"Installers pay us for enquiries, and we only show installers who pay us"*, but no installer pays today and none are shown. And there's no named author ("the Agenor editorial team"; the author page is hidden pending a bio). |
| **Accuracy** | 🟢 Green | 12 of 12 headline figures match official sources today. No outdated figures found. One wording point (solar-to-VEU move called "legislated") and one checker inconsistency (Solstice case). See §4. |
| **SEO** | 🟠 Amber | Technically excellent: Lighthouse 98–99 on mobile, CLS 0, unique titles and descriptions, self-canonicals, no noindex, no thin pages (smallest main content 636 words), no orphans. But **http:// returns HTTP 500**, town names aren't indexable, and 11 guides have only 4–6 internal links pointing to them. |

---

## 2. Crawl vs plan

- **Sitemap:** `/sitemap-index.xml` → `/sitemap-0.xml`, 72 URLs, all return 200, all self-canonical, none noindex. robots.txt allows everything except `/api/`, `/thanks/` and `/form-error/`.
- **Missing vs the 74-URL plan (2):**
  - `/victoria/shepparton/`: planned for Wave 3, not built. The checker already has a Shepparton link in its data (`specificLgaAreaUrls["Greater Shepparton"]`) but hides it because the page isn't enabled.
  - `/about/gurinder-singh/`: hidden on purpose until Guri supplies a bio. Correct per decision.
- **Extra or renamed:** none. Every live URL is in the plan.
- **Schema:** WebSite, Organization (with ABN), WebPage and BreadcrumbList on all pages. Article on guides, FAQPage on 70 pages, HowTo on 4 pages, WebApplication on 5 tools.
- **Hosts:** `https://www.` → 301 to `https://` apex ✅. `http://householdrebates.com.au/` and `http://www.…` → **500 Internal Server Error** (5 of 5 tries) ❌.
- **Email DNS:** MX is Hostinger, SPF is set, DMARC is `p=none`.

---

## 3. Business alignment

### Customer
- **Homes:** clear. A postcode box sits above the fold, then the checker, and upgrade cards show labelled figures ("Indicative discount (the provider confirms)").
- **Small businesses:** the path is real, but the front door hides it.
  - Hero text: *"Victorian households upgrading inefficient gas or electric appliances…"*. Title: *"Victoria Home Energy Rebates: 2026 VEU Guide"*.
  - The business card sits 8th of 8 in the grid.
  - The pivot in the business review (homes **and** small businesses, with business leads weighted up) isn't reflected on the home page.
- **Checker:** opens "Step 1 of 6: Is this for a home or a business?" ✅, matching the spec.

### Area (from postcodes.csv)
| Place | Postcode | Live checker and area page | Correct? |
|---|---|---|---|
| Diggers Rest | 3427 | Metropolitan · mains gas · Mild · zone 4 · Melton 93% / Hume 7% → North-West Corridor page | ✅ |
| Sunbury | 3429 | Metropolitan · gas · Mild · zone 4 · Hume | ✅ |
| Gisborne | 3437 | Regional · gas · Cold · zone 5 · Macedon Ranges | ✅ |
| New Gisborne | 3438 | Metropolitan · gas · Cold · zone 5 (insulation "about $2,010 (our estimate)") | ✅ |
| Bendigo | 3550 | Regional · gas · Cold · zone 4 | ✅ |
| Ballarat | 3350 | Regional · gas · Cold · zone 5 | ✅ |
| Geelong | 3220 | Regional · gas · Mild · zone 4 (insulation "about $1,590 (our estimate)") | ✅ |

- **Pages live:** North-West Corridor, Macedon Ranges, Mitchell, Latrobe Valley, Mildura, Bendigo, Ballarat, Geelong, Solstice towns, 4 metro hubs plus inner Melbourne, and 6 metro councils.
- **Gap, by 2021 regional dwellings from postcodes.csv:**
  - Greater Shepparton (28,925 dwellings) is planned but missing.
  - No page yet: Bass Coast (29,988), East Gippsland (26,229), Baw Baw (23,369), Wellington (23,052), Surf Coast (20,302), Wodonga (20,043), Campaspe (17,853) and Warrnambool (15,969).
- **Search visibility of towns:** the postcode page lists all 719 postcodes as numbers without JavaScript, but town names only appear after the JS search runs. A Victorian A–Z town directory, like the NSW plan's, would fix this cheaply.

### Money
| Hook | Live today? | Note |
|---|---|---|
| Quote/lead form | Off (by design) | The About and FAQ pages explain it's closed. The checker CTAs send users to Energy Victoria's provider directory. |
| Rule-change alerts | Off and hidden | Built (prompt 29a/b). Privacy section 4 already describes it. |
| Email waitlist (store only, no sends) | ❌ None | No `type="email"` input on any page. |
| Affiliate (energy switching etc.) | ❌ None | Business review ranks this low. Fine. |
| Analytics | ❌ None found | No analytics script. Search Console is DNS-verified. Nginx keeps 30-day logs (per the privacy policy), so log-based stats are possible with no privacy change. |
| Future lead hooks | Partly | The checker has a CTA slot per outcome. How Quotes Work and About describe the named-installer consent model. There's no visible "coming soon: get matched with a named installer" hook. |

**Business reading:** the plan's revenue line #2 ("an owned alert list") is the only one that can start before the lawyer, the installers and the election result. Right now every visit leaves nothing behind. Even a measured funnel (checker starts and finishes by area) would let us decide by early December whether leads are worth pursuing.

### Trust
- ✅ "Not a government website", the ABN, and "Independent guide run by Agenor Services" appear on every page.
- ✅ Every figure shows its source, check date and the official page's update date.
- ✅ Election notice on the home page, the checker and the area pages (28 Nov 2026).
- ✅ Legal spot-checks (3 of 28): Malaysia server named (privacy section 8), forms and alerts marked "awaiting qualified Australian legal review", independence wording.
- ❌ The banner reads *"Installers pay us for enquiries, and we only show installers who pay us, not every installer in your area."* This is present tense and untrue today, since no installer pays and none are shown. It's an Australian Consumer Law accuracy risk that undercuts the trust advantage, and the About page already says it more accurately ("when open").
- ⚠️ No named author or reviewer. The author page is hidden until Guri supplies a bio.
- ⚠️ Check dates are inconsistent on the same page (13, 14 and 15 Nov all appear on the home page). Minor, but it reads as sloppy.

---

## 4. Figure spot-check (12 headline figures)

All were checked on 16 Nov 2026. The "Fetched" column gives the source.

| # | Site figure | Official figure | Source | Fetched | Result |
|---|---|---|---|---|---|
| 1 | Room gas heater → split (3–9 kW): $630 to $1,610 | "$630 to $1,610" | [Energy Vic heating & cooling](https://www.energy.vic.gov.au/victorian-energy-upgrades/products/heating-and-cooling-discounts) (page updated 29/10/26) | live 15:45 | ✅ |
| 2 | Ducted gas → ducted RC: up to $2,520 / $4,200 / $5,530 (10/16/22.4 kW) | Same | same | live 15:45 | ✅ |
| 3 | Business ducted gas → 56 kW ducted: up to $8,820 | "Up to $8,820" | same | live 15:45 | ✅ |
| 4 | Ducted co-payment: at least $3,000 incl. GST from 30 Sep 2026 | "minimum co-payment of $3,000 (including GST) … Applicable from 30 September 2026" (6A–6C) | [VEU Specifications v25.0 PDF](https://www.energy.vic.gov.au/__data/assets/pdf_file/0041/795488/Victorian-Energy-Upgrades-Specifications-2018-Version-25.pdf), p.29 | live 15:30 | ✅ |
| 5 | Gas HW → heat pump $560; electric → heat pump $630; combined with Solar Homes up to $1,560 | Same | [Energy Vic hot water](https://www.energy.vic.gov.au/victorian-energy-upgrades/products/hot-water-system-discounts) (updated 26/10/26) | source-watch capture 08:15 today (live fetch 403 bot block) | ✅ |
| 6 | Ceiling insulation up to $1,500 metro / $2,100 regional | Same | [Energy Vic insulation](https://www.energy.vic.gov.au/victorian-energy-upgrades/products/insulation-discounts) (updated 21/10/26) | live 15:47 | ✅ |
| 7 | Weather sealing, house, 5-year warranty: $700 (2-year $350; apartment $70/$140; townhouse $280/$560) | Same | [Energy Vic weather sealing](https://www.energy.vic.gov.au/victorian-energy-upgrades/products/weather-sealing-discounts) (updated 11/11/26) | capture 08:15 today | ✅ |
| 8 | Induction cooktop $140; gas supply saving about $350 to $400 a year | "$140 per product"; "around $350 to $400 a year" | [Energy Vic induction](https://www.energy.vic.gov.au/victorian-energy-upgrades/products/induction-cooktop-discounts) | live 15:28 | ✅ |
| 9 | Solar Homes PV up to $1,400; income cap $150,000 | Same | [Solar Victoria PV rebate](https://www.solar.vic.gov.au/solar-panel-rebate) | live 15:45 | ✅ |
| 10 | Solar Homes hot water up to $1,000 / $1,400 locally made | Same | [Solar Victoria hot water rebate](https://www.solar.vic.gov.au/hot-water-rebate) | live 15:45 | ✅ |
| 11 | Battery: around 30%, 5–100 kWh, taper 100% / 60% / 15% at 14 / 28 / 50 kWh | Same | [DCCEEW Cheaper Home Batteries](https://www.dcceew.gov.au/energy/programs/cheaper-home-batteries) (updated 9 Jun 2026); [CER 1 May 2026 changes](https://cer.gov.au/news-and-media/media/2026/march/battery-rebates-are-changing-1-may-2026) | live 15:45 | ✅ |
| 12 | Retrospective discounts lodged within 6 months of calendar year end; households max 2 hot water systems | Same | Energy Vic retrospective and hot water pages | capture 08:15 today | ✅ |

**Wrong or outdated figures: none.**

**Wording and logic points (not wrong figures):**
- **Solar PV pages:** they say *"Under currently legislated Victorian policy, Solar Homes … transition into VEU from 1 July 2027."* Solar Victoria calls this an announcement ("On Saturday 17 October, the Victorian Government announced…", [source](https://www.solar.vic.gov.au/solar-support-continue-through-victorian-energy-upgrades-program)), not legislation, and it's exposed to the 28 Nov election. Change "legislated" to "announced".
- **Checker, Solstice case:** for a Solstice customer whose home is under 2 years old, the result shows the VEU + Solar Homes "combined up to $1,560 / $1,960" even though the VEU line isn't available to them. The combined figure overstates what they can get. See §5.
- **Staleness:** the site's own build check blocks figures older than 45 days. Figures checked 13 Nov hit that limit around 28 Dec 2026, so the post-election re-check (30 Nov–5 Dec) must happen before then anyway.

---

## 5. Eligibility checker

I ran the live checker in headless Chrome by loading its own share-link state, so these are real rendered results, not a reading of the code. The data comes from the page's `checker-bootstrap` JSON (75 rules, 42 fields, 22 messages, 93 figures) and `/data/postcodes.vadc3d29c.json` (719 rows, identical to `postcodes.csv`).

| Spec test | Expected | Live result | Pass |
|---|---|---|---|
| 1. 3427, owner, house > 2 yrs, ducted gas → ducted, gas HW → heat pump, income under cap | Area card "Diggers Rest · Melton (93%) / Hume (7%) · Metropolitan · mains gas · Mild · zone 4"; RH-2 $2,520/$4,200/$5,530 + co-pay $3,000; RW-1 $560; SH-HW $1,000/$1,400 (combined $1,560/$1,960); FED-STC; retrospective footer; North-West Corridor link | Exactly that | ✅ |
| 2. 3437 Gisborne insulation / 3438 New Gisborne | Up to $2,100 / about $2,010 (our estimate) | Same, with "How we estimated this" | ✅ |
| 3. 3029 Tarneit, home built 2025, wants heating and cooling | Age rule blocks heating line; draughts and appliances still offered | Heating "Not eligible" (building age); RD-1 and RA-1 Likely | ✅ |
| 4. 3515 Marong, Solstice, home 1 yr, gas HW | SOL-1 banner; SOL-2 instead of the age block; no income question | SOL-1 and SOL-2 ($600 top-up) shown; no income question | ✅ (see issue C2) |
| 5. Business 3064, 20 car-park lights + 100 kW PV | BL-2 $3,150; BP-1 $9,100 at $70 VEEC + STC note | Same | ✅ |
| 6. Business on scheduled register, not opted in | Not eligible for VEU; only FEDERAL battery offered | Same | ✅ |

**Extra rule checks:**
- **RD-1 (weather sealing by home type):** apartment → $70/$140 only ✅. House or townhouse → townhouse and house examples ✅. Other/not sure → all three ✅. $700 is never shown alone ✅.
- **RD-2 (gas heater safety):** the open-flued/flueless caveat shows ✅. It's printed twice, as an info card and again inside RD-1 (C4).
- **$3,000 ducted co-payment:** shown for household and business ducted systems ✅. Multi-split of 10 kW or more → $3,000 ✅.
- **Ceiling insulation by area:** metro 3000 → up to $1,500 ✅. Bendigo 3550 → up to $2,100 ✅. Geelong 3220 (Regional Mild) → about $1,590 estimate ✅. Mildura 3500 (Regional Hot) → about $1,510 estimate ✅.
- **Clothes dryers for business:** offered with provider confirmation ✅, matching the spec change.

**Checker issues:**
- **C1 (P3):** with "Other / not sure" home type, the banner says lines show as "Possibly", but the weather sealing line still shows "Likely".
- **C2 (P2):** Solstice under-2-years case shows the VEU + Solar Homes combined figure although VEU doesn't apply.
- **C3 (P3):** ducted gas → "4 single splits" sits under one "Minimum you pay at least $3,000" line. That co-payment applies to the multi-split option only; single splits under 10 kW are $200 each.
- **C4 (P3):** the RD-2 caveat is duplicated.

**Not verified:** keyboard and screen-reader flow, the step-by-step UI on a real phone, print and copy-link output, and the "Back" and "Start again" buttons. The step flow was confirmed only to Step 1 of 6. Every combination beyond these 16 runs is also unverified.

---

## 6. SEO basics

| Check | Result |
|---|---|
| Indexability | All 72 indexable, self-canonical, `lang="en-AU"` ✅ |
| Sitemap / robots | Valid; robots lists the sitemap ✅ |
| Search Console | DNS verification record present ✅ (I couldn't check whether the sitemap was submitted or indexing has started) |
| http → https | **500 error on http:// (apex and www)** ❌ |
| Duplicate titles / descriptions | None ✅. All titles ≤ 60 chars, descriptions ≤ 160 |
| H1 | Exactly one per page ✅ |
| Thin pages (< 300 words) | None. Smallest `<main>` is 636 words (About) ✅ |
| Orphans | None. Fewest inbound links: `/victoria/gas-vs-heat-pump-running-costs/` (4); 10 more guides have 6 |
| Speed (Lighthouse lab, mobile, from the box) | Home: perf 99, LCP 1.4 s, CLS 0, TBT 0 ms. Checker: perf 99, LCP 1.2 s. NW Corridor: perf 98, best practices 93 ✅ |
| Field Core Web Vitals | Not available: PSI API over quota and no CrUX data yet for a new site |
| Console errors | The CSP `style-src 'self'` blocks inline `style=""` attributes on 24 pages (small font and margin tweaks lost). Cosmetic |
| Rich results | FAQPage schema on 70 pages. Google only shows FAQ rich results for government and health sites, so it's harmless but gains nothing. Keep it for AI answer engines |
| Town-name coverage | Town names aren't in the static HTML of the postcode page ❌ (see Area) |

---

## 7. Findings table

| # | Page | Issue | Why it matters for the business | Fix | Priority |
|---|---|---|---|---|---|
| 1 | Whole site (http://) | `http://householdrebates.com.au` and `http://www.` return HTTP 500 | Anyone following an http link (old posts, emails, QR codes, some typed visits) hits an error page, and Google may record server errors | nginx: 301 every http request to `https://householdrebates.com.au$request_uri` | **P1** |
| 2 | All pages (top banner) | "Installers pay us for enquiries, and we only show installers who pay us" is untrue today | Australian Consumer Law accuracy risk; contradicts the About page; weakens the trust advantage | Reword to future or conditional (see task IB-2) | **P1** |
| 3 | Site-wide | No analytics; no checker funnel events | We can't test the two-week go/no-go or the 15%/60% funnel assumptions, or see which areas matter | Log-based analytics now (no privacy change), plus cookieless checker events after a privacy update | **P1** |
| 4 | Home | Hero, H1 and title say "households" only; business card is 8th of 8 | The pivot is "homes and small businesses", and business leads are worth more | Add a Home / Business split in the hero; move the business card up | **P1** |
| 5 | Home, 2027 pages, checker | 28 Nov election is 12 days away; 45-day figure gate expires about 28 Dec | Rule changes could make pages wrong overnight. This is also the best traffic moment of the year | Prepare "if kept / if repealed" copy now; schedule a re-check for 30 Nov–5 Dec | **P1** |
| 6 | Site-wide | No demand capture (alerts hidden, no waitlist) | Every visitor leaves nothing behind; the owned list is revenue line #2 | Guri's decision: (a) wait for the lawyer, or (b) open a store-only waitlist with express consent and no sends. Option (b) needs one confirmation-email decision (see IB-6) | P2 (decision this week) |
| 7 | /victoria/shepparton/ | Planned page missing | 6th-largest regional council by homes; GMCA Solar Savers is a confirmed local hook | Build as planned (Wave 3 spec) | P2 |
| 8 | /victoria/postcode/ | Town names not in static HTML; no A–Z town list | Town-name searches ("Wodonga energy rebates") can't land; Guri asked for "many more" towns | Add a server-rendered A–Z of all localities linked to the checker with `?pc=` | P2 |
| 9 | Regional councils | No pages for Bass Coast, East Gippsland, Baw Baw, Wellington, Surf Coast, Wodonga, Campaspe, Warrnambool | Large regional audiences with Regional/Cold figures (higher insulation discount) | Wave 5: 8 council pages using the AreaLayout | P2 |
| 10 | 11 guides with 4–6 inbound links | Weak internal linking (e.g. running-costs calculator has 4) | Money pages (calculator, ducted→splits, electric HW→heat pump) get little link weight | Add contextual links from hubs, area pages and checker results | P2 |
| 11 | Checker (Solstice < 2 yrs) | Combined VEU + Solar Homes figure shown when VEU doesn't apply | Overstates the benefit for a vulnerable group | Hide `vic-hw-combined-*` when RW-1/RW-3 aren't Likely | P2 |
| 12 | /victoria/solar-panel-rebate/, /victoria/veu-vs-solar-homes/ | "currently legislated" for the 1 Jul 2027 solar move into VEU | It's an announcement, exposed to the election | Change to "announced on 17 Oct 2026" | P2 |
| 13 | /about/ + author | No named author or reviewer | E-E-A-T and trust, especially for "money" pages | Guri's bio → publish `/about/gurinder-singh/`; swap "Agenor editorial team" | P2 |
| 14 | /privacy/ | Names Hostinger Mail as the alerts sender, while the checklist says no provider is chosen | The policy must match reality when alerts go live | Confirm the provider, or mark it as "planned" | P2 |
| 15 | Site-wide (NSW readiness) | Victoria hard-coded in the home H1/title, nav, checker postcode rule (`/^3\d{3}$/`) and a single postcode file | `/nsw/` fits the URL scheme, but the home page and checker need per-state logic | Plan a state-neutral home page and per-state checker data before NSW Wave 1 | P2 |
| 16 | Checker | "Not sure" banner says Possibly; weather sealing line says Likely | Small inconsistency | Apply the G-NOTSURE downgrade to RD-1 when R4 is "other-not-sure" | P3 |
| 17 | Checker | "4 single splits" shown under the $3,000 multi-split co-payment | Could put people off a cheaper option | Show co-payments per option line | P3 |
| 18 | Checker | RD-2 caveat printed twice | Clutter | Show once | P3 |
| 19 | 24 pages | CSP blocks inline `style=""` | Minor visual drift; console errors | Move to CSS classes | P3 |
| 20 | Home and others | Mixed check dates (13, 14, 15 Nov) on one page | Looks inconsistent | Show one "Figures checked" date per page, the oldest | P3 |
| 21 | DNS | DMARC `p=none` | Fine now; tighten before alerts send | Move to `quarantine` after DKIM is verified | P3 |

---

## 8. Top 10 actions

1. **Fix http → https** (500 error). Indie Builder, this week.
2. **Reword the payment banner** so it's true today. Indie Builder, this week.
3. **Turn on measurement:** GoAccess (or similar) on the nginx logs now, plus cookieless checker start/finish events by postcode area after a one-line privacy update. Confirm the sitemap is submitted in Search Console (Guri).
4. **Put businesses on the front door:** Home/Business choice in the hero, title tweak, business card moved up.
5. **Election readiness:** draft "kept" and "repealed" versions of the 2027 pages and the home notice now; re-check every figure 30 Nov–5 Dec.
6. **Decide on demand capture** (Guri): wait for the lawyer, or open a store-only, consent-based waitlist with no sends.
7. **Build Shepparton** and a server-rendered Victorian A–Z town directory.
8. **Wave 5 regional councils** (8 pages, ranked by homes) once the measurement from action 3 shows regional demand.
9. **Checker polish:** fix C2 (Solstice combined figure), then C1, C3 and C4.
10. **NSW readiness spec:** state-neutral home page and per-state checker data before any NSW page is built.

---

## 9. Task specs for Indie Builder

All tasks are content and config changes for Antigravity. Guri reviews each prompt before it runs. No lead form or alerts go live from these tasks.

### IB-1: Redirect all http traffic to https (P1)
- **Goal:** no visitor or crawler sees a 500 error.
- **Change:** nginx server blocks for `householdrebates.com.au` and `www.householdrebates.com.au` on port 80 return `301 https://householdrebates.com.au$request_uri`.
- **Acceptance:**
  - `curl -I http://householdrebates.com.au/victoria/bendigo/` → 301 to `https://householdrebates.com.au/victoria/bendigo/`.
  - Same for `http://www.`.
  - No 5xx on any of the 72 URLs over http.

### IB-2: Make the payment disclosure true today (P1)
- **Where:** site-wide top banner (BaseLayout). Check FAQ and How Quotes Work for any present-tense copies.
- **Current:** "Installers pay us for enquiries, and we only show installers who pay us, not every installer in your area."
- **Proposed:** "Free, independent guide. Our quote service isn't open yet. When it opens, named installers will pay us for enquiries you choose to send, and we'll only show installers who pay us. How we're paid"
- **Acceptance:**
  - No page says installers currently pay.
  - The About page's "when open" wording is unchanged.
  - Wording flagged for the lawyer pack (Australian Consumer Law item).

### IB-3: Measurement without cookies (P1)
- **Part A (no privacy change):** install log-based stats (e.g. GoAccess) over the existing 30-day nginx logs, available to Guri behind a login. Report: page views by URL, referrers, and 404s and 5xx.
- **Part B (privacy update first):** a cookieless, first-party event endpoint under `/api/` (already disallowed in robots.txt) that records `checker_start`, `checker_step_n` and `checker_result` with S1 (residential or business), VEU area and LGA only. No IP storage beyond the server logs, no personal data, no third-party script, CSP unchanged.
- **Acceptance:**
  - Privacy section 5 updated (the "no tracking cookies" promise still holds).
  - A weekly CSV of checker starts and finishes by area and branch.

### IB-4: Home page for homes and small businesses (P1)
- **Change:**
  - Hero line: "Victorian energy upgrade discounts for homes and small businesses."
  - Two buttons: "For my home" → checker with `S1=residential`; "For my business" → checker with `S1=business` (or the business hub).
  - Move the "Business upgrades" card to 2nd position and show a labelled figure on it, e.g. "Ducted gas → 56 kW ducted: up to $8,820 (Energy Victoria, checked …)".
  - Title: "Victoria Energy Rebates for Homes & Businesses (2026)" (60 characters or fewer).
- **Acceptance:**
  - Hero shows both audiences.
  - Business figure carries its label and check date.
  - Lighthouse performance stays ≥ 95.

### IB-5: Election-day kit (P1, prepare now, publish after the result)
- **Change:** draft two copy sets, behind a content flag, for the home notice, `/victoria/gas-to-electric-hot-water-2027/`, `/victoria/gas-hot-water-broken-before-or-after-march-2027/`, `/victoria/gas-hot-water-ban-exemptions/`, `/victoria/new-homes-all-electric-2027/`, `/victoria/landlords-rental-standards-2027/` and the checker messages RW-8, RH-9 and RI-5:
  - (a) "Rules kept"
  - (b) "Rules to be repealed or under review"
- **Acceptance:**
  - Switching the flag swaps the copy with no code change.
  - Nothing is published until Venture Architect re-verifies against official pages (30 Nov–5 Dec).

### IB-6: Optional store-only waitlist (P2, only if Guri says yes)
- **Change:** an email field plus an unticked consent box ("Email me when Victorian rebate rules change. You can unsubscribe at any time."), a collection notice link, storage on the existing VPS, and **no emails sent** until the lawyer, provider and sender-address gates are cleared.
- **Open question for Guri and the lawyer:** whether to send a plain confirmation email (double opt-in) now, or hold all sends.
- **Acceptance:**
  - Consent record (timestamp, wording version, page).
  - Delete-on-request path.
  - Privacy section 4 updated to say sign-ups are stored but no emails are sent yet.

### IB-7: Shepparton page and Victorian A–Z town directory (P2)
- **Shepparton:** build `/victoria/shepparton/` per url-map.csv (Wave 3). Cite GMCA only for Solar Savers (per spec section 9), use postcode rows from `postcodes.csv` (3630 etc.), and add it to the footer and the "Find your area" list.
- **Town directory:** on `/victoria/postcode/` (or a new `/victoria/towns/`), render every locality from `postcodes.csv` server-side, grouped A–Z, each linking to `/victoria/eligibility-checker/?pc=NNNN` and to its area page where one exists.
- **Acceptance:**
  - "Wodonga" and "Warrnambool" appear in the static HTML.
  - Page weight is acceptable (lazy-expand groups).
  - No new thin pages.

### IB-8: Checker polish (P2/P3)
- **C2:** hide the `vic-hw-combined-solar-homes*` figures unless a VEU hot water line (RW-1 to RW-4) is Likely.
- **C1:** when R4 is "other-not-sure", show RD-1 as Possibly.
- **C3:** show a co-payment under each option line: 4 single splits → $200 each (under 10 kW); multi-split → $1,000 / $3,000 by size.
- **C4:** show the RD-2 caveat once.
- **Acceptance:** re-run the 16 cases in `live-checker-tests-2026-11-16.json`. Only the intended lines change.

### IB-9: Wording and consistency fixes (P2/P3)
- `/victoria/solar-panel-rebate/` and `/victoria/veu-vs-solar-homes/`: change "Under currently legislated Victorian policy" to "Under the Victorian Government's 17 Oct 2026 announcement".
- One "Figures checked" date per page (the oldest figure's date).
- Move inline `style=""` attributes to CSS classes (24 pages) so the CSP stops blocking them.
- Privacy: name the alerts mail provider as "planned" until it's chosen.

### IB-10: NSW readiness spec, no build (P2)
- **Write a short design note covering:**
  - A state-neutral home page (H1 "Australian home & business energy rebates", state picker).
  - Per-state nav.
  - Per-state postcode data files (`/data/postcodes-vic…json`, `/data/postcodes-nsw…json`).
  - The checker's postcode check driven by state config rather than `/^3\d{3}$/`.
  - Per-state footer area lists.
- **Confirm:** `/nsw/…` URLs from `nsw/nsw-url-map.csv` slot in without changing any `/victoria/` URL.

---

## 10. Items needing Guri (not Indie)
- Confirm the sitemap is submitted in Google Search Console, and share access if you'd like me to read the indexing reports.
- Decide on IB-6 (waitlist now, or wait for the lawyer).
- Supply your bio for the author page.
- After 28 Nov: green-light the re-check and the election copy swap.

## Limits of this review
- Lab speed only; no field Core Web Vitals.
- Two Energy Victoria pages were bot-blocked live, so I used today's 08:15 source-watch capture for them.
- The checker was tested through 16 state-restored runs, not by clicking through every step.
- Legal fixes were spot-checked (3 of 28), not re-audited.
- I didn't check traffic, indexing or rankings: no Search Console access, and Ahrefs is on the free plan.
