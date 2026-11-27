# Prompts 50–54: SEO fixes from the Search Console export (27 Nov 2026)

Source: `docs/seo/seo-audit-2026-11-27.md`, built from `householdrebates.com.au-Performance-on-Search-2026-11-27/` (web search, 14–24 Nov 2026: 1,427 impressions, 8 clicks, average position about 50).

**Guri's decisions (27 Nov 2026):**
- Run these after prompts 45–49.
- Titles and descriptions may change, for named pages only.
- New town pages may be built.
- Split by election risk: election-neutral work now, solar and 2027 wording only after the re-check.

Run them **one at a time, in this order**, after **45–49 are merged**. Merge each after Guri's review before starting the next, because they share `CHANGELOG.md`, `docs/design/p42/seo-before.json` and `site/src/lib/checker/links-data.json`. Every prompt branches from `main`, doesn't merge, push or deploy, and ends with a STOP. Antigravity runs them; Claude checks each report before you merge.

> **Preflight status (27 Nov 2026):** Prompts 50–54, this index, `prompts/GOAL-50-54-preflight.md`, `docs/seo/seo-audit-2026-11-27.md`, `docs/review/prompts-50-54-preflight.md`, and the `.gitignore` entry for `householdrebates.com.au-Performance-on-Search-*/` were audited and committed on branch `docs/p50-54-preflight`. Once that branch is merged, each prompt's runner skips re-saving its prompt file if `main` already matches.

| # | File | What it does | Priority | Risk | Guri must decide |
|---|---|---|---|---|---|
| 50 | `50-seo-titles-descriptions-intent.md` | New titles/descriptions for 10 named pages (checker, provider finder, heating & AC, business hub, `/victoria/` hub, size guide, heat pump, 2 Melbourne hubs, ducted heating); short sections answering "near me", "gas heater rebate?", "what size"; ≥ 9 in-body links to the 2 money pages with zero impressions | **P1, now** | Low. H1s unchanged; baseline updated for named fields only | Review the title/description table (old vs new) |
| 51 | `51-energy-concessions-guide.md` | Turns `/victoria/concession-card-holders/` into the full Victorian energy concessions guide (winter gas, non-mains, excess gas, medical cooling, URGS…), with how to apply via retailers; official DFFH sources only; current-year figures only | **P1, now** | Low–medium. Same URL; title, description and H1 change | OK to mention large retailers by name in one plain sentence (default yes, if verified) |
| 52 | `52-regional-town-pages.md` | New `/victoria/benalla/`, `/victoria/moira/` (Cobram, Yarrawonga, Numurkah), `/victoria/surf-coast/` (Torquay, Lorne); "Towns and suburbs covered" on every area page; checker links | **P1/P2, after 49** | Medium. 3 new URLs and URL-map rows 75–77; anti-doorway rule (≥ 5 verified facts each, or the page isn't built) | Merging is the release decision for each page |
| 53 | `53-is-it-free-myth-busters.md` | "Is it really free?" answers (heat pumps, door seals, business LEDs) centred on the scams page; old VESI name; glazing in the intro | P2, now | Low. No SEO-field changes | — |
| 54 | `54-post-election-seo-refresh.md` | **HOLD.** Solar page Q&A ("$7,000 rebate?", how to apply, free panels) with new title/H1; "what the election changed" on the five 2027 pages; battery description after 1 Jan 2027 | **P1 when unblocked** | Medium. Depends on the verified outcome | Run only after prompt 23 + 47's switch; tell Antigravity the outcome (kept / under review / changed) |

## Suggested order with 45–49
`45 → 46 → 47 (kit) → 48 → 49 → 50 → 51 → 52 → 53`, then **after the re-check (30 Nov–5 Dec): 23 → 47 switch → 54.**
50 and 51 are small and can go as soon as 49 is merged. 52 needs 49's Wave 5 plan and A–Z.

## For Guri (not Antigravity)
- After each deploy: `INDEXNOW=1 ./ops/deploy-site.sh` (Antigravity runs it), then **Request indexing** in Search Console for the changed or new URLs (up to about 10 a day).
- Now: request indexing for `/victoria/gas-hot-water-to-heat-pump/`, `/victoria/ducted-gas-to-ducted-reverse-cycle/`, `/victoria/reverse-cycle-vs-gas-heater/`, `/victoria/veu-minimum-co-payment/`, `/victoria/postcode/`. Export **Indexing → Pages** so we can see why 15 URLs have no impressions.
- Backlinks: see the audit's §9 (councils, GMCA, community energy groups, COTA/U3A for the concessions guide).
- Next Search Console export: around **27 Dec 2026** (6 weeks of data), then re-run the audit.
