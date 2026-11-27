# Post-Election Re-Check Runbook (30 Nov – 5 Dec 2026)

This runbook covers how to re-verify Victorian energy rebate and 2027 electrification rules after the **Saturday 28 November 2026** Victorian state election, fill placeholders in `site/src/data/election-copy.json`, and flip the single switch in `site/src/data/rule-status.json`.

**Nothing switches automatically.** The site remains in `outcome: "pending"` (byte-identical to pre-election live copy) until Venture Architect / Guri re-verifies every official page below and approves the switch commit.

---

## 1. Official pages to open between 30 Nov and 5 Dec 2026

Open each source below in a browser and record the date you checked it (`checkedOn` in `site/src/content/sources/<id>.yaml`):

1. **Energy Victoria caretaker / election status:** `energyvic-caretaker-banner`
2. **2027 gas hot water & existing homes:** `energyvic-existing-homes`, `energyvic-electrification`, `energyvic-hot-water`
3. **Legislation & regulation 45E exemptions:** `legvic-bpar-2025`, `austlii-reg-45e`, `vic-gazette-s654-2025`
4. **2027 all-electric new homes:** `energyvic-new-buildings`
5. **2027–2030 rental minimum standards:** `cav-min-energy-standards`, `energyvic-rental-efficiency`, `energyvic-heating-cooling`
6. **Solar Homes → VEU move (1 July 2027):** `solarvic-pv-into-veu`, `solarvic-pv-rebate`
7. **Every figure checked on 13 Nov 2026** in `site/src/content/figures/vic-veu.yaml` (heating/cooling, hot water, business VEU, Solar Homes hot water & PV, combined figures).

---

## 2. 45-day figure staleness deadline (~28 Dec 2026)

`check-figures.mjs` blocks any build where a figure's `checkedOn` is more than **45 days old** (`MAX_FIGURE_AGE_DAYS=45`).
- Figures checked on **13 Nov 2026** hit the 45-day limit on **28 Dec 2026**.
- Figures checked on **14 Nov 2026** hit the limit on **29 Dec 2026**.
- During the 30 Nov – 5 Dec re-check, update `checkedOn` on every re-verified source in `site/src/content/sources/` and every re-verified figure in `site/src/content/figures/vic-veu.yaml`.

---

## 3. How to fill placeholders and switch (single commit)

1. Decide the outcome based on the official pages:
   - `"kept"` — the Victorian Government has confirmed the 2027 rules and/or Solar Homes → VEU move remain in place.
   - `"under-review"` — the Victorian Government has announced a review, delay, or repeal (note: current law still applies until amended).
2. In `site/src/data/election-copy.json`, replace every `<<PLACEHOLDER>>` in the chosen variant (`kept` or `under-review`) with exact, verified facts from official pages:
   - `<<WHAT>>` — exact rule or program confirmed / under review
   - `<<DATE>>` — date of the official announcement or update (e.g. `2 Dec 2026`)
   - `<<SOURCE>>` — official publisher & page title (e.g. `Energy Victoria — Electrification and efficiency standards`)
   - `<<ACTION>>` (for `under-review` only) — `review`, `delay`, or `repeal` as stated officially
3. Update `checkedOn` to the re-check date (`>= 2026-11-29`) on every source referenced in `sourceIds[outcome]`, and refresh `checkedOn` on re-checked figures in `vic-veu.yaml`.
4. In `site/src/data/rule-status.json`, set:
   - `"outcome": "kept"` (or `"under-review"`)
   - `"verifiedOn": "2026-12-XX"` (must be `>= 2026-11-30`)
   - `"verifiedBy": "Gurinder Singh"` (or reviewer name)
   - Update `"checkedOn"` (and `"status"` / `"recheckedOn"` if retiring the election banner per `rule-status.ts`).
5. Run the full test suite (`npm run build && npm run check && npm test && npm --workspace=site run test:e2e`). `site/scripts/check-election.mjs` will block the build if any placeholder remains, `verifiedOn < 2026-11-30`, `verifiedBy` is blank, or any referenced source has `checkedOn < 2026-11-29`.
6. Commit as a single commit, merge to `main`, and deploy with `INDEXNOW=1 ./ops/deploy-site.sh`.

---

## 4. Items needing a separate decision at switch time

These are **not** controlled by the `outcome` switch and require explicit review (and SEO baseline updates where noted):

1. **SEO title / meta description updates** (need separate `docs/design/p42/seo-before.json` baseline updates if wording changes):
   - `/victoria/new-homes-all-electric-2027/` — meta description starts with *"Under currently legislated rules, new Victorian homes must be all-electric from 1 January 2027…"*
   - Any guide title/description referencing 2027 gas rules if a rule is repealed or delayed (see Prompt 54).
2. **Macedon Ranges bulk-buy closed note:** remove the temporary closed note after **30 Nov 2026** (listed in `docs/CHECKLIST.md`).
3. **`reviewBy: 2026-12-05` frontmatter field** on `home.mdx` and other election-watch guides (`check-figures.mjs` fails builds after `reviewBy` passes — extend or remove `reviewBy` during the 30 Nov – 5 Dec re-check).
