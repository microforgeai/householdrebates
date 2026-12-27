# Prompt 56 – URGENT: gas ban revoked, plus ship the December updates (27 Dec 2026)

## Why this is urgent
The live site says that from 1 March 2027 a failed mains gas water heater must be replaced with an electric one. **That building rule was revoked on 22 December 2026.** The old rule, or a reference to it or its dates, appears on up to 29 live pages, and readers could buy equipment because of it.

There is also a hard deadline. `check-figures` rejects figures older than 45 days, so 72 figures (checked 13 Nov) block every deploy **from 29 Dec 2026**, 51 more from 30 Dec and 2 more from 31 Dec. The live site stays up, but can't be corrected until they are rechecked.

Run this **before** prompt 55. It replaces Part B of prompt 54.

## Verified facts (Venture Architect opened these pages on 27 Dec 2026)
| Fact | Official source |
|---|---|
| The Building and Plumbing Amendment Regulations 2025 have been revoked. An existing home's gas hot water system "can be replaced with a new gas hot water system". | Planning Victoria, "Lifting the gas ban", updated 22 Dec 2026: https://www.planning.vic.gov.au/guides-and-resources/strategies-and-initiatives/lifting-the-gas-ban |
| The Planning Minister signed the revocation regulation. | Premier, 22 Dec 2026: https://www.premier.vic.gov.au/first-step-towards-scrapping-labors-gas-ban |
| New homes that **don't need a planning permit** can connect to gas. Planning-scheme bans affecting other new homes and subdivisions are **still to be lifted** by a separate amendment. | Same Planning Victoria page |
| New and existing commercial buildings can connect to and use gas. | Same Planning Victoria page |
| **Rental standards have not been confirmed as changed.** Energy Victoria still says that from 1 March 2027 a failed rental heater must be replaced with an efficient reverse-cycle unit, and a failed rental water heater with an efficient electric one. | Energy Victoria heating/cooling and hot water discount pages, both updated 22 Dec 2026 |
| Every VEU amount on the heating/cooling, hot water and weather sealing pages matches our stored figures. No caretaker notice was found on them. | The same pages, plus weather sealing (updated 15 Dec 2026) |
| The battery taper and quarterly STC tables match the December draft. Still "Subject to Regulations being made". The program ends 31 Dec 2029. | DCCEEW, updated 15 Dec 2026 |

**Conflict to handle openly:** Energy Victoria's hot water page still shows the old rule for all existing homes, despite its 22 Dec update. The Planning Victoria page and the Premier's release specifically describe the revocation, so follow them and note that some government pages haven't caught up.

**Not found:** the revocation regulation's number and commencement date. Look on legislation.vic.gov.au and in the Gazette. If you can't find them, say "announced and signed on 22 December 2026" and don't state a commencement date.

**STOP and report** if, when you open them, either the Planning Victoria page or the Premier's release no longer supports these facts.

## Standing rules
- **Don't lose the uncommitted work.** `main` has 38 modified files. No stash, reset, checkout or clean.
- **Every live URL stays.** All 76 URLs in `docs/design/p55/urls-live-2026-12-27.txt` must still build and stay in the sitemap. No renames, removals, noindex or redirects. The only new URL is `/about/gurinder-singh/`, making 77.
- **Neutral wording.** Report what changed. Don't praise or criticise either policy or party. Say "the 2027 gas replacement rule was revoked", not "gas ban scrapped", in body copy. Search-facing titles may use "gas ban" because readers search for it.
- No news or party sources for what the rules are. No predictions about rentals, VEU or Solar Homes.
- Update a `checkedOn` date **only** after opening that page and comparing the value that day. Never bulk-bump dates. If a page won't open, leave its date and report it.
- Don't raise `MAX_FIGURE_AGE_DAYS` or weaken a guard to get a pass.
- Independence notice, CSP, feature flags, consent text and bundle budgets stay as they are.

---

## Part A – Secure the December work
1. Create `release/p56-gas-rule-and-december` from the current `main`, carrying the uncommitted changes with you.
2. Commit them in logical groups: battery; Boroondara; closed farm grant; author profile and schema; checker SEO fields; internal links and other guides.
3. Commit `prompts/`, `docs/design/p55/` and this prompt. Don't commit `.claude/`; list it in `.git/info/exclude`.
4. **Fix before release:**
   - **Broken profile link:** `https://agenorit.com.au/about/gurinder-singh/` returns 404. Use `https://www.agenorit.com.au/about` in the visible links only, and remove the dead URL from `sameAs`. Update the unit test.
   - **Battery end date:** replace "Jan–Mar 2030 onward: 0" with a plain line saying DCCEEW lists the program as ending on 31 December 2029. Remove the unused figure. Set `pageLastUpdated: 2026-12-15`.
   - **Boroondara:** its figure expires on 31 Dec and would block builds from 1 Jan. Remove the amount and retire the figure, and use wording that stays true afterwards, for example: "energy.gov.au listed this program as available until 31 December 2026 or until funds ran out. Check with the council before relying on it."
5. **Two failing Playwright tests:** the only failures in the 45-test run on 27 Dec. Update only what the new battery copy changes:
   - `alerts.spec.ts`: expects the old heading `#what-changes-on-1-january-2027`. Keep that ID available on the page so old links work.
   - `p46-checker-cases.spec.ts`: battery check dates and two taper descriptions.

## Part B – Correct the gas rule everywhere
1. Search `site/src` for `March 2027`, `1 January 2027`, `45E`, `legislated`, `gas ban`, `phase-out`, `all-electric` and `2027 rule`. Put every hit in a table: file, sentence, rule type, action. Rule types:
   - **Existing homes, gas replacement:** revoked. Correct it.
   - **New homes:** partly lifted. Use the planning-permit distinction above.
   - **Commercial:** revoked. Correct it.
   - **Rentals:** still listed. Keep, with source and check date, and add that the revocation doesn't mention rental standards.
   - **Battery and Solar Homes dates:** separate programs. Don't change them as part of this step.
2. Add source records for the Planning Victoria page and the Premier's release. Mark the 2025 regulation, regulation 45E and Gazette records as historical. Two "existing/new buildings" Energy Victoria pages may be gone (the existing-homes one returned "Page not found"): stop citing any that are.
3. **Main pages to rewrite** under their existing URLs, answer first:
   - `/victoria/gas-to-electric-hot-water-2027/`: what was planned, what was revoked, what owners can do now, what still applies to rentals. Switching remains a choice with VEU discounts.
   - `/victoria/gas-hot-water-broken-before-or-after-march-2027/`: owner-occupiers can choose gas or electric; rentals are separate.
   - `/victoria/gas-hot-water-ban-exemptions/`: owners no longer need an exemption because the rule was revoked. Keep a short historical explanation.
   - `/victoria/new-homes-all-electric-2027/`: the planning-permit distinction and the pending amendment.
4. **Then correct:** home, `/victoria/`, FAQ, LPG homes, renters, landlords, apartments, get-off-gas planner, heat pump and gas-to-heat-pump guides, reverse-cycle vs gas, solar hot water, area pages, business pages, 404, footer and header labels, alert text, `llms.txt`. Remove any urgency based on the revoked rule.
5. **Checker:** RW-8 must no longer tell owner-occupiers they must go electric. RH-9 and RI-5 (rentals) stay, freshly sourced. Check `rules-meta.json`, `notes.ts`, `fields-meta.json` and `links-data.json`. Add tests: an owner-occupier with failed gas hot water sees no compulsory-electric message; a rental still sees the rental rule.
6. FAQ answers and JSON-LD must match the corrected copy.

## Part C – Retire the election notice
The kit only supports one outcome for everything (`kept` or `under-review`). The real result is mixed, so **don't** force either.
1. Remove the "election may change these rules" notice from every page and from the checker.
2. Replace it, only on pages that discuss the gas rule, with a short dated notice: the replacement rule for existing homes was revoked on 22 December 2026, rental standards are still listed, with a link to the Planning Victoria page.
3. Pages about VEU or Solar Homes say nothing about the election unless an official source confirms a change. Keep the Solar Homes move described as an announcement dated 17 October 2026, and note Solar Victoria still lists it.
4. Update `rule-status`, `check-election`, `check-rule-status` and their tests to model this. The new guard must fail if any page says an owner-occupier's gas water heater must be replaced with electric.
5. The author page describes election tracking. Update that paragraph.

## Part D – Recheck figures and overdue reviews
1. Recheck all 125 figures dated 13–15 Nov against their official pages. The three pages in the facts table already matched on 27 Dec, but open them again and record your own check. Also recheck stale sources, FAQs and `postcodes.json`.
2. Review every page with a passed `reviewBy`, then set a new date: **2027-01-31** for gas, new-home and rental pages; **2027-02-15** for battery. Macedon Ranges and North-West Corridor: remove the finished bulk-buy notice.
3. If any amount has changed, list old, new and source in the report.

## Part E – Titles and descriptions
Change only these, and only in the matching `seo-before.json` entries. Report before and after. Titles 60 characters or fewer; descriptions 70–155.

| URL | Title |
|---|---|
| `/victoria/gas-to-electric-hot-water-2027/` | `Victoria Gas Ban Revoked: Gas Hot Water Rules Now` |
| `/victoria/gas-hot-water-broken-before-or-after-march-2027/` | `Broken Gas Hot Water in Victoria: Your Options Now` |
| `/victoria/gas-hot-water-ban-exemptions/` | `Reg 45E Gas Hot Water Exemptions: What Changed` |
| `/victoria/new-homes-all-electric-2027/` | `New Homes in Victoria: Are Gas Connections Allowed?` |
| `/victoria/lpg-homes/` | `Bottled LPG Homes in Victoria: VEU Discounts Guide` |

Also fix any description or H1 that states the revoked rule, including home, apartments and FAQ. The checker title and description, the author page, and the `ImageObject`/`Person` schema additions come from the December work and are allowed.

---

## Checks
`npm run build`, `npm run check`, Vitest, and full Playwright with axe. On this Mac, Playwright needed browser build 1254, which wasn't installed; use `npx playwright install chromium` if it's still missing. Then confirm:
- 77 URLs in the sitemap: the 76 live ones plus the author page.
- A search of `site/dist` finds no statement that owner-occupiers must replace gas with electric, and no "election may change these rules".
- No broken links. The replaced external links return 200.

## STOP 1 – Guri approves the wording
Report: the hit table; before/after text of the four rewritten pages and the new notice; SEO changes; figure recheck table; test results; screenshots at 375 and 1280 of home, the main gas page, the landlord page and the checker result. The **public author profile** (bio, PMP and PMI-ACP credentials, LinkedIn link) is already approved: Guri said yes on 27 Dec 2026. Publish it as drafted, with the broken AgenorIT link fixed as in Part A. This approval covers the profile only, not the deploy.

**Don't merge or deploy until Guri says "ship 56".**

## Part F – Ship (only after "ship 56")
1. Merge to `main`, push, then run `INDEXNOW=1 ./ops/deploy-site.sh`. Stop if any check fails.
2. On the live site: the release ID matches; all 77 URLs return 200 without a redirect; the four gas pages, home and the checker show the corrected wording; the old notice is gone.
3. If something is wrong, run `VPS_HOST=hostinger-vps ./ops/rollback.sh site` and report. Rolling back restores the old, incorrect gas wording, so fix and redeploy quickly.
4. Give Guri the list for Search Console "Request indexing": the four gas pages, home, `/victoria/`, landlords, renters, battery and the checker.
