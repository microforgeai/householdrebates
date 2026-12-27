# Prompt 55 – Homepage, header and footer redesign, with every URL locked (27 Dec 2026)

## Goal
Give householdrebates.com.au a modern, distinctive look using the **existing brand colours**. This prompt covers the homepage, header, footer and shared fonts/tokens only. Guide pages, area pages and the checker keep their current layouts and get their own prompts later.

**This is a visual change. No URL changes, no page is added or removed, and no redirect is needed.**

Reference files (already in the working tree, untracked; commit them in your first commit):
- `docs/design/p55/concept.html`: the design to follow. Open it in a browser at 1280px and 375px, light and dark. It is a visual reference, not code to paste: it uses Google Fonts, inline styles and an inline script, all of which the live CSP blocks. Its menu, footer, FAQ, sources and area links are shortened; the real build keeps the full versions.
- `docs/design/p55/urls-live-2026-12-27.txt`: the 76 URLs in the live sitemap on 27 Dec 2026. All 76 returned 200.
- `docs/design/p55/home-links-live-2026-12-27.txt`: the 50 distinct internal links on the live homepage.

> **Updated 27 Dec 2026: run prompt 56 first.** The 2027 gas replacement rule was revoked on 22 December 2026. Prompt 56 corrects the site and ships the December work, so this prompt starts from the 77-URL site it leaves behind. `concept.html` still shows the old gas rule and election notice: follow its layout, never its wording.

## Gate 0 – Uncommitted work on main (do this first)
On 27 Dec 2026, `main` had 38 modified files that were neither committed nor live (edited around 10–14 Dec: battery guide, figures, author profile, `robots.txt`, schema, SEO baseline). They also enable row 73, which adds a **77th URL**, `/about/gurinder-singh/`, and change the checker's title and description.

1. Run `git status --short` and `git diff --stat`.
2. If those changes are still uncommitted, **STOP** and ask Guri whether to finish and ship them first (recommended) or park them on their own branch. Do not stash, discard, reset or mix them into this work.
3. Start only from a clean `main` that matches `origin/main`.
4. If Guri shipped them first, the expected URL set is the 76 plus `/about/gurinder-singh/`. Otherwise it is exactly the 76. State which applies in your report.

## Standing rules
- **Branch:** `feat/p55-homepage-redesign` from clean `main`. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **SEO guard:** `check-seo-unchanged` must pass with **no edit to `seo-before.json`**. No title, meta description, canonical, robots, H1, `og:title` or JSON-LD type changes on any URL.
- **Figures:** every amount renders through the figures collection and `<Money>`, with label, scenario, source and check date. Never type a number into copy, SVG or CSS.
- **Legal wording:** the independence notice text, position (first, non-sticky) and size (13px or more) stay exactly as they are.
- **Rule notice:** keep whatever notice prompt 56 leaves in place, where it shows then. Don't edit its wording or data.
- **CSP unchanged:** no inline styles or scripts, no outside hosts. No new runtime dependencies. No raised bundle budgets.
- **Flags** stay as they are.
- **Tests:** `npm run build`, `npm run check`, Vitest and full Playwright including axe must pass.
- **Docs:** dated entry in `CHANGELOG.md`; update `docs/CHECKLIST.md`.

---

## Part A – Lock the URLs before touching the design
1. Add `site/scripts/check-url-lock.mjs` and put it in `npm run check`. It fails if:
   - any URL in the expected set is missing from the built sitemap or has no built `index.html`;
   - the sitemap contains a URL outside the expected set;
   - any link in `home-links-live-2026-12-27.txt` is missing from the built homepage. Compare the full href including `#` fragments.
2. Commit it and prove it passes on the **current** design before changing any layout.
3. Keep the IDs that links point to (`#upgrade-guides`, `#how-it-works`, `#how-we-are-paid`, `#your-rights`), the postcode form's `GET /victoria/eligibility-checker/?pc=`, and both `#a=` audience links.

## Part B – Fonts and tokens
1. Self-host **Gabarito** (700, headings) and **Figtree** (400, 600, body) as Latin-subset WOFF2 under the site's own origin, with their OFL licence files. `font-display: swap`, system fallbacks with matched metrics so layout shift stays at 0.05 or less. Preload at most two files. Total font weight 90 KB or less.
2. Reuse the existing colours in `tokens.css`; introduce no new hues. Add named tokens for the fixed hero colours, which are the same in light and dark: `#084237` (deep), `#0d5c4d` (eucalyptus), `#58d5ba` (mint).
3. Fonts apply site-wide through the tokens. Check that guide, area and checker pages don't wrap badly or overflow. Don't restyle them.

## Part C – Header and footer (all pages)
1. Header: deep green band, white text, mint "Check eligibility" button, as in the concept.
2. Keep **every existing nav link, label and destination**, including the mobile menu and its no-JS behaviour. The concept's four-item menu is only a sketch.
3. Footer: deep green, with all current links, headings, area groups (24 areas) and publisher text kept.

## Part D – Homepage
Order: hero, trust line, upgrade guides, how it works, 2027 gas rule, areas, FAQ, sources.

1. **Hero:** H1 and lead unchanged. The postcode form is the main action, with "For my home" and "For my business" kept as links. The cutaway house sits on the right at 1024px and up, and below the form on phones.
2. **House:** inline SVG with eight pins: solar, ceiling insulation, split system, draught proofing, induction, battery, hot water, business.
   - Build the selector **without JavaScript**: a radio group with CSS showing the matching details panel. It must work by keyboard, with a visible focus ring and a real label per pin ("Heat pump hot water", not just the amount).
   - Each panel shows the upgrade name, its `<Money>` figure with source and check date, and a link to its guide. Insulation and induction have no homepage figure: show the existing blurb and link, no amount.
   - Pin amounts come from the same figure entries at build time. Position pins with classes, not `style=""`.
   - Below 640px, pins become dots with touch targets of at least 24px that don't overlap (44px where space allows).
3. **Upgrade guides:** replace the card grid with grouped rows as in the concept. All eight links stay. Keep `data-upgrade-grid` on the container and one element per link so tests can count eight.
4. **How it works:** three numbered steps, the accredited-provider warning with both its links, and the "written quote" illustration in place of `VeuFlowDiagram` on this page only. Label it "Illustration only, not to scale. A minimum co-payment applies." Other pages keep the diagram.
5. **Gas rule update:** full-width green band, split into two columns such as "What was revoked" and "What still applies". Use the corrected copy that prompt 56 put live, and don't bring back the revoked rule. If that copy no longer suits two columns, use one.
6. **Areas:** every current area link goes to **its own page**, plus the postcode search. (The concept points them all at one page; don't copy that.)
7. **FAQ and sources:** keep the full `Faq` and `SourceList` components and content. Restyle only.
8. No scroll animations. One short transition on selection is fine and must respect `prefers-reduced-motion`.

## Part E – Tests
Only these existing expectations may change, because the layout they describe is being replaced. List each edit in the report:
- `p42-ui-refresh.spec.ts`: the `.upgrade-card` selector and the homepage `[data-veu-flow-diagram]` check.
- `p43-post-launch.spec.ts`: the homepage diagram-position test.

Don't loosen any other test, including homepage height of 6,500px or less at 375×812, 900 words or fewer, H1 top at 300px or less, and no sideways scroll at 320px.

Add `p55-homepage-redesign.spec.ts` covering: eight pins selectable by keyboard with JS disabled; each panel links to the right guide; the postcode form works without JS; axe passes in light and dark at 375 and 1280.

---

## Acceptance
- URL lock passes: every expected URL built, none added, all 50 homepage links present.
- `check-seo-unchanged` passes with the baseline file untouched.
- Lighthouse mobile (local) is 95 or more in all four categories on `/`, `/victoria/air-conditioner-rebate/` and `/victoria/eligibility-checker/`.
- 0 inline `style=""` in `site/dist`; CSP unchanged; bundle budgets unchanged.
- All tests pass.

## Report
Gate 0 outcome. Branch and commits. URL lock output with the count. SEO check output. Test edits. Lighthouse scores. Font sizes. Screenshots into `docs/design/p55/`: `/` at 375×812 and 1280×800 in light and dark, plus one guide, one area page and the checker before and after at both widths. Anything skipped and why.

**STOP.** Guri reviews before anything is merged or deployed.

## After Guri approves and it is deployed (separate go-ahead)
Request every expected URL on the live site and confirm each returns 200 directly, with no redirect and an unchanged canonical. If any fails, roll back to the previous release and report.
