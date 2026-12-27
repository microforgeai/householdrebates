# Prompt 48 – Store-only waiting list and cookieless checker counts, both built and switched off (16 Nov 2026)

## Goal
Right now every visit leaves nothing behind, and we can't see how the checker is used. Guri has decided (16 Nov 2026):

1. **IB-6 – a STORE-ONLY waiting list.** It collects an email address with express consent (an unticked box) and **sends nothing at all**: no confirmation email, no welcome email, no marketing, no alerts. Sending stays impossible until a lawyer has checked it, the alerts sender postal address (PO box) is set, and Guri gives a separate yes.
2. **IB-3 Part B – cookieless checker counts.** Count checker starts, steps and results by branch and area, with no cookies, no personal information and no third-party script. Part A of IB-3 (the weekly GoAccess report) is already live from prompt 43; don't touch it.

Both are built behind flags that default to **off**, with privacy wording ready. Nothing collects anything until Guri switches it on, and the API isn't deployed yet anyway (`/opt/householdrebates-api` and the API deploy are separate checklist steps).

## Standing rules (apply to every part)
- **Branch:** create `feat/p48-waitlist-events` from the current `main` (expected at `6ae81ce` or later; if an earlier prompt from 45–49 has been merged since, start from that newer `main`). Commit on the branch only. **Don't merge, push or deploy.** Don't touch the VPS, DNS, Hostinger or GitHub settings.
- **First commit:** save this prompt as `prompts/48-waitlist-and-checker-events.md` (exact text).
- **SEO guard:** `check-seo-unchanged` must pass. No title, meta description, canonical, robots, H1, `og:title` or JSON-LD type may change on any existing URL unless a part below names that URL and field. Where a part does allow a change, update `docs/design/p42/seo-before.json` **only for the named URL and fields**, and paste the before and after values into your report.
- **Figures:** every dollar figure, percentage or date-bound rule goes through the existing figures collection (`site/src/content/figures/vic-veu.yaml`) and `<Money>` / `<MoneyPair>` / `HeroBlock`, with its label, scenario, source and check date. Never type a number into copy. No `$` in titles, schema or FAQ answers. Nothing UNVERIFIED. Any new source goes in `site/src/content/sources/` with `checkedOn` set to the day you actually opened the page.
- **Shepparton:** the local program (Goulburn Murray Solar Savers) cites GMCA only (`gmca-solar-savers`). Never cite or link the council's own Solar Savers page.
- **Security and size:** the CSP stays exactly as it is (`default-src 'self'` …, no inline styles or scripts). No new runtime dependencies (dev-only use of existing tools is fine). The island JS budgets in `check-bundles.mjs` stay; don't raise a cap.
- **Banners:** the `RuleStatusNotice` election banner stays on every page and section that shows a VEU, gas-rule or Solar Homes figure. `check-copy.mjs` banned phrases still apply.
- **Flags:** `PUBLIC_LEADS_ENABLED`, `PUBLIC_ALERTS_ENABLED`, `legalReviewed` and `alertsLegalReviewed` stay false. Any new flag added by this prompt defaults to **off**.
- **Tests (all must pass with every flag off):** `npm run build`, `npm run check` (every guard, including `check-seo-unchanged`, `check-legal`, `check-figures`, `check-overlap`, `check-bundles`), Vitest, and Playwright including the axe checks.
- **Docs:** add a dated entry (16 Nov 2026 or the day you run it) to `CHANGELOG.md` using its Added / Changed / Fixed / Ops / Docs format, and update `docs/CHECKLIST.md` (tick what this prompt finishes, add any new go-live steps it creates).
- **No secrets** in commits, reports or chat. Placeholders like `<<NAME>>` only.

### Rules just for this prompt
- **No sending code path.** Nothing under the waitlist module may import `api/src/mail/*` or any mail driver. Add a test that fails if it does.
- **No cookies.** Neither endpoint sets a cookie; the client uses no `localStorage`, `sessionStorage` or cookies for these features. Add tests asserting no `Set-Cookie` header.
- **Separate storage.** The waitlist gets its own SQLite file (`waitlist.sqlite`, beside the existing DBs, like `deriveAlertsDbPath` in `api/src/alerts/config.ts`). Checker counts get their own file (`events.sqlite`). Don't add tables to `leads.db` or `alerts.sqlite`.
- **Follow the existing patterns** in `api/src/alerts/` (config, `db.ts`, migrations, `routes.ts`, `repository.ts`, `cli/*`) and `api/src/antispam.ts` (form token, honeypot `website` field, HMAC IP hash, rate counters, identical 202 bodies so nobody can tell whether an email is already on the list).
- **Server files are repo-only.** You may edit `ops/nginx/householdrebates.com.au.conf`, `ops/systemd/*`, `ops/backup.sh` in the repo. Don't copy them to the server, don't SSH, don't deploy.
- The waiting list and the alerts sign-up must never both be on: the build fails if `PUBLIC_WAITLIST_ENABLED` and `PUBLIC_ALERTS_ENABLED` are both `true`.
- No privacy or consent wording goes live with a flag on until the lawyer pack item is ticked or Guri explicitly waives it in writing (see Part C gate).

---

## Part A – Waiting list: API (flags off)
1. **Config** `api/src/waitlist/config.ts`: `WAITLIST_ENABLED` (default `false`), `WAITLIST_DB_PATH` (derived as above), `WAITLIST_CONSENT_VERSION`, `WAITLIST_HASH_SECRET` (refuse to start in production with the dev default, like alerts), `WAITLIST_RATE_LIMIT_PER_IP_HOUR` (default 5), `WAITLIST_RETENTION_MONTHS` (default 12).
2. **Migration** `api/src/waitlist/migrations/003_waitlist.sql`:
   - `waitlist_signups(id, email, email_hash UNIQUE, status CHECK IN ('stored','erased','expired'), created_at_utc, source_page, ip_hash, user_agent, erased_at_utc, erase_method)`
   - `waitlist_consents(id, signup_id REFERENCES waitlist_signups, version, text_sha256, text_snapshot, privacy_version, page, given_at_utc)`
   - `rate_counters` (same shape as alerts)
3. **Route** `POST /waitlist` (nginx will map `/api/waitlist`):
   - 503 when `WAITLIST_ENABLED` isn't `true`.
   - JSON or form-encoded only (415 otherwise); same-origin `Origin`/`Referer` check (403).
   - Honeypot `website` filled → identical 202, nothing stored.
   - Form token via the existing `/form-token` (reject < 4 s or > 2 h).
   - Valid email, `consent === true` (the box is unticked by default), known `consentVersion` → else 422 with field errors.
   - HMAC IP rate limit → 429.
   - Store the sign-up and the consent record (exact text snapshot, SHA-256, version, privacy version, page, UTC timestamp). Duplicate email → identical 202, no new row, no error.
   - **Send nothing.** Return the identical 202 body.
4. **CLI** (mirror `api/src/alerts/cli/*`): `waitlist:stats` (counts only), `waitlist:export --email` (for access requests), `waitlist:erase --email` (nulls `email`, `ip_hash`, `user_agent`; `status = erased`), `waitlist:purge` (nightly: null `ip_hash`/`user_agent` after 30 days; set `status = expired` and null `email` after `WAITLIST_RETENTION_MONTHS`; delete consent records 24 months after erase or expiry). Hook `waitlist:purge` into the existing `hr-purge.service` in the repo.
5. **Backups:** include `waitlist.sqlite` and `events.sqlite` in `ops/backup.sh` (same `age` encryption and 30-day rotation).
6. **nginx (repo file only):** add `location = /api/waitlist` with the same headers include, `limit_req zone=hr_api burst=3 nodelay`, `limit_req_status 429`, proxying to `127.0.0.1:8787/waitlist`, placed above the `location ^~ /api/ { return 404; }` catch-all. Run `nginx -t` only if you have a local nginx; otherwise say so.
7. **Tests** (`api/test/waitlist.test.ts`): disabled → 503; honeypot; bad token; too fast; missing consent; bad version; rate limit; duplicate; stored rows and consent snapshot; erase; purge at 30 days and at 12 months; no `Set-Cookie`; no mail import.

## Part B – Waiting list: site (flag off)
1. Consent text, new version `waitlist-v1`, in `site/src/data/consent/waitlist-v1.ts` (mirror `alerts-v1.ts`, and wire it into `check-consent-hash.mjs`):
   > Add my email to the Household Rebates waiting list. When we start rule-change emails, you can email me about changes to Victorian energy rebate rules. I understand you won't email me before then, and I can ask you to delete my email at any time.
2. Collection notice right above the button (short, plain English, with a link to privacy section 10): who we are (Agenor Services Pty Ltd, ABN), what we keep (your email, the consent wording and time, the page, and a 30-day hashed IP and browser string for spam protection), why (only for the future rule-change emails), **that we send nothing until rule-change emails start**, where it's stored (a server in Malaysia), that it's never shared with installers, how long (deleted after 12 months if emails haven't started, or sooner on request), and how to delete it (email `privacy@householdrebates.com.au`).
3. Component `WaitlistSignup.astro` + a small client script, mirroring `AlertSignup.astro` / `AlertSignupIsland.astro` / `alert-signup.client.ts`: email field, **unticked** consent checkbox, hidden honeypot, form token, inline success message ("You're on the list. We won't email you until rule-change emails start."). Render nothing unless `PUBLIC_WAITLIST_ENABLED === 'true'`. If the alerts pattern has a no-JS path, mirror it; otherwise show a `<noscript>` line explaining how to join by email.
4. Placement (only renders with the flag on): the homepage after the 2027 gas rule card, `/victoria/gas-to-electric-hot-water-2027/`, and the eligibility checker page **below** the checker island (not inside it, so the checker bundle doesn't grow).
5. Playwright with the flag on in a test build: unticked by default, can't submit without ticking, honeypot hidden from users and screen readers, keyboard and axe clean, no cookie or storage writes. With the flag off: no waitlist markup anywhere in `site/dist`.

## Part C – Privacy notice, retention and breach plan
1. `site/src/content/pages/privacy.mdx`:
   - New section **"## 10. Waiting list (stored only, no emails sent yet)"** at the end. **Don't renumber** sections 1–9 (`check-legal.mjs` looks for "## N. Email alerts" and other pages link to section numbers). Cover: what's collected, the single purpose, that nothing is sent until rule-change emails start (and that, before any email is sent, we'll follow the consent rules that apply then), storage in Malaysia, no sharing with installers, the 12-month retention with automatic deletion, deletion and access on request through `privacy@`, and that it's separate from quote enquiries and alerts.
   - Section 6 table: add rows for waiting-list sign-ups (12 months from sign-up, or until erased on request), waiting-list consent records (24 months after deletion), `ip_hash`/`user_agent` on waiting-list sign-ups (30 days), and checker counts (Part D; aggregated, no personal information, 24 months).
   - Section 5: add the checker counts bullet from Part D.
   - Bump the policy version (for example `2026-11-16-v4`, or the next one after prompt 45) and `updatedOn`.
   - Frontmatter: add `waitlistGoLiveApproved: false` and `checkerEventsGoLiveApproved: false`.
2. `check-legal.mjs`: fail the build if `PUBLIC_WAITLIST_ENABLED=true` and (`waitlistGoLiveApproved` isn't `true` **or** section 10 is missing **or** the privacy page still has unresolved `<<…>>`). Same for `PUBLIC_CHECKER_EVENTS_ENABLED=true` with `checkerEventsGoLiveApproved` and the section 5 bullet. Add tests for both.
3. `docs/data-breach-response-plan.md`: add `/var/lib/householdrebates/waitlist.sqlite` and `events.sqlite` to scope; add `WAITLIST_ENABLED=false` and `EVENTS_ENABLED=false` to containment; add the count query for waitlist rows with `email IS NOT NULL`; note `events.sqlite` holds no personal information.
4. `docs/legal/waitlist-consent-v1.md` (mirror `alerts-consent-v1.md`): the consent text, the collection notice, the privacy section 10 text, and the open question for the lawyer: **when alerts start, can stored sign-ups be emailed on this consent, or must each person first get one confirmation email (double opt-in)?** Add a matching item to `docs/lawyer-pack.md`.

## Part D – Cookieless checker counts (IB-3 Part B, flags off)
1. **API** `POST /events` (nginx `/api/events`, same rate-limit zone, plus `access_log off;` for that location so these requests don't add IP lines to the access log). Flag `EVENTS_ENABLED` (default `false` → 204 and drop). Accept only:
   - `e`: `checker_start` | `checker_step` | `checker_result`
   - `n`: step number 1–12 (for `checker_step` only)
   - `s1`: `residential` | `business`
   - `area`: `Metropolitan` | `Regional`
   - `lga`: must match a primary LGA name in the postcode data, else dropped
   Anything else → 204 and drop. **Never** accept or store a postcode, answers, IP, user agent, referrer or timestamp finer than the day.
2. **Storage** `events.sqlite`: one table of daily aggregate counts, `checker_daily(day, event, step, s1, area, lga, count, PRIMARY KEY(day, event, step, s1, area, lga))`, upsert `count = count + 1`. Purge rows older than 24 months.
3. **CLI** `events:export --from --to` → CSV of starts, results and step drop-off by week, branch, area and LGA. Optionally have `ops/weekly-report.sh` write that CSV into the weekly report folder when `events.sqlite` exists.
4. **Client:** inside the checker, behind `import.meta.env.PUBLIC_CHECKER_EVENTS_ENABLED === 'true'` so the code is removed from the bundle when off. Use `navigator.sendBeacon('/api/events', …)`; skip entirely if `navigator.globalPrivacyControl` is true or `doNotTrack === '1'`. Fire `checker_start` once per page load on the first answer, `checker_step` on each step, `checker_result` once on the result. Report checker bundle bytes with the flag off (must be unchanged) and on (must stay within the cap; aim for ≤ 400 B gz extra).
5. **Privacy section 5 bullet:** "Checker counts (not switched on yet): when switched on, the Eligibility Checker sends an anonymous count when you start it, move between steps and see a result, with only whether it's for a home or business and your area type and council. It sends no postcode, no answers and no identifier, sets no cookie, and we keep only daily totals for 24 months. Your browser's Global Privacy Control or Do Not Track setting turns it off."
6. **Tests:** API validation and dropping; no `Set-Cookie`; aggregate-only storage; bundle unchanged with the flag off; with the flag on in a test build, a Playwright run through the checker produces exactly one start and one result count and nothing else leaves the page.

## Part E – Checklist and changelog
`docs/CHECKLIST.md`, new section "Waiting list and checker counts (each needs Guri's yes)":
- [ ] Lawyer checks waitlist consent, collection notice and privacy section 10 (or Guri waives in writing for collection only; sending always needs the lawyer)
- [ ] Alerts sender postal address set (PO box), before any send
- [ ] `/opt/householdrebates-api` created and API deployed (existing item)
- [ ] `WAITLIST_HASH_SECRET` set in `/etc/householdrebates/api.env` by Guri (never in chat)
- [ ] nginx `/api/waitlist` and `/api/events` locations applied, `sudo nginx -t` passes
- [ ] Guri flips `waitlistGoLiveApproved` / `checkerEventsGoLiveApproved` and the flags
Plus the `CHANGELOG.md` entry.

---

## Acceptance
- With every flag off: `site/dist` contains no waitlist form and no event code; checker bundle bytes unchanged; `/api/waitlist` and `/api/events` return 503/204; live site output unchanged apart from the privacy page; `check-seo-unchanged` passes.
- With flags on in a test build: sign-up works end to end, stores a consent record, sends nothing, sets no cookie; counts are aggregate only.
- Guards block switching either feature on without approval and the privacy wording.
- API tests, Vitest, Playwright and axe pass.

## Report
Branch and commits (API, site, privacy/legal, events as separate commits). The full consent text, collection notice and privacy section 10 and section 5 text, so Guri can read them without opening files. The new privacy section 6 rows. Bundle bytes. The test list. The go-live steps.

**STOP.** Guri reviews. Nothing is deployed, no flag is switched on, and no email is ever sent from this work.
