# Aligning impressions ↔ clicks ↔ actions

**Date:** 2026-12-09  
**Inputs:** GSC export `astonslaw.com-Performance-on-Search-2026-12-09` (16 months, Web); Vercel Web Analytics API (`alc-staging` / astonslaw.com, events since ~2026-05-30); live host/lang check.  
**Not an unlock** to change SERP copy, schema, or UI — recommendations only. SERP/schema/copy locks still apply.

---

## 0. What “alignment” means (research consensus)

Success is **not** “more impressions.” Across practitioner workflows and Google’s own framing:

- An impression is only “shown.” It is not a request to rewrite the page ([Search Triage](https://searchtriage.com/guides/google-search-console/impressions-no-clicks); [SearchConsole.ai](https://searchconsole.ai/knowledge-base/high-impression-low-ctr)).
- Intent alignment can **raise clicks while impressions fall** — wrong queries stop getting shown ([SEOAmy intent mismatch case](https://seoamy.com/insights/review-keyword-intent-mismatch-in-google-search-console/): CTR 13.9%→19.9%, clicks up, impressions slightly down).
- Google: title/snippet help humans **decide to click**; they are not documented as a ranking lever ([Title links](https://developers.google.com/search/docs/appearance/title-link); [meta description](https://developers.google.com/search/docs/appearance/snippet)).

**Astons scoreboard (keep these separate):**

| Layer | Metric | Source |
|---|---|---|
| SERP quality | Clicks, CTR, **non-junk** impr share | GSC (exclude US-spell + ignore-list) |
| Arrival quality | Google-referrer visitors | Vercel |
| Actions | `call_click` / `whatsapp_click` / `book_click` / `lead_form_success` / `booking_completed` unique visitors | Vercel |

---

## 1. Astons evidence (already measured)

### GSC (16 months)

- **591,511 impr / 1,372 clicks ≈ 0.23% CTR**
- Jul–Sep 2026: **229k impr / 353 clicks / 0.15% CTR** (position improved to ~13 while CTR collapsed)
- Desktop: **488k impr (83%) / 0.08% CTR** vs mobile **101k / 0.94% CTR**
- Homepage www+apex ≈ **91% of page impressions**
- Top-1000 queries: US spelling (`defense`/`attorney`/`dui`) ≈ **157k impr / 11 clicks**; three queries alone (`dui lawyer`, `criminal defense lawyer`, `criminal defense attorney`) ≈ **136k impr / 2 clicks at positions ~3–4**
- Brand queries CTR healthy; guides/timescales/about CTR far above home

### Vercel (≈30 May–9 Dec 2026)

- ~**2,375** visitors; ~**821** Google-referrer visitors
- Contact proxies (unique visitors): call **65**, WhatsApp **59**, book **73**, lead success **11**, booking completed **3**
- Jul–Sep: Google visits rose (148→191/mo) while call/book unique visitors stayed flat/declining — impression spike did **not** scale actions

### Live technical (2026-12-09)

- `www` → apex **308** already; `lang="en-GB"`; `og:locale=en_GB`; canonical/schema on apex
- GSC Pages still credit a large historical **www** home row — monitoring/property lag vs live redirect (use Domain property + apex-aligned reporting)

---

## 2. Research findings by lever

### A. Stop treating junk impressions as a problem to “win”

**Sources:** Search Triage (ignore list for wrong-country / wrong-audience); Vannor (fix vs ignore); SEOAmy (intent mismatch).

| Query family (Astons) | Research action |
|---|---|
| US spelling / DUI / attorney | **Ignore list** — do not rewrite UK pages to chase them |
| Broad “criminal solicitor” at weak CTR | Usually **ignore or soft-filter** in titles; do not pretend to be a solicitor firm |
| Brand, police/arrest, first-24h, timescales, fees, London defence with chambers fit | **Fix / grow** |

**Success definition:** share of impressions from ignore-list falls; absolute clicks and Google→action rise.

### B. You cannot hard-block US SERPs with hreflang alone

**Sources:** [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) (hreflang for *pairs* of locale URLs; language detected from content, not `lang`/`hreflang` alone); [Lumar / Google commentary](https://www.lumar.io/office-hours/hreflang/) — you cannot define that pages will *never* appear in other countries; John Mueller-class guidance: set expectations.

**Implication for Astons:** single UK site → **no** `en-US` alternate to point at. Soft signals only:

- Keep `lang="en-GB"` (already)
- Optional: `Content-Language: en-GB` HTTP/meta (Bing historically recommended content-language; Bing **removed** Webmaster geo-target UI in 2020 — [SERoundtable](https://www.seroundtable.com/bing-webmaster-tools-drops-geo-targeting-30085.html))
- Visible + SERP copy that is unmistakably **England & Wales / London / UK criminal procedure** (copy unlock required) — helps humans refuse US results; may slowly reduce wrong matching; **not guaranteed**
- NAP / `addressCountry: GB` already in schema — keep; do not invent US pages

**Do not:** invent a fake US site for hreflang; IP-based content swaps (Google multi-regional docs warn against IP cloaking for locale).

### C. Consolidate hosts so signals and GSC match one URL

**Sources:** [Google consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls); [Redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects).

Live: www already 308→apex. Still:

1. Prefer **Domain** property `astonslaw.com` in GSC (covers both hosts)
2. Confirm sitemap, internal links, ads, GBP (if any) all use **apex**
3. Expect www home row to decay slowly in URL-prefix reports

This improves measurement clarity and signal consolidation; it does **not** by itself kill `dui lawyer` matching.

### D. Align clicks on *salvageable* queries: page fit + human SERP

**Sources:** Google title-link best practices (descriptive, no stuffing, brand concise); SearchPilot YMYL (test, don’t assume; legal titles that feel predatory can backfire — industry commentary); own GSC (barrister/Direct Access weak as primary SERP language; Criminal Defence / lawyer / situation language dominates impressions).

**Method (one URL at a time — own week-2 plan + measurement hygiene):**

1. GSC → query → Pages: is the **right** URL showing? (Home soaking solicitor/US head terms is often wrong page, not fixable by title alone.)
2. If wrong page: strengthen the matter/guide URL (internal links, clearer H1/lead) so Google can pick it — **no lazy formulae**; per-page research.
3. If right page + position ≤10 + low CTR: unlock a **human** title/description that states jurisdiction + job (e.g. emergency UK defence / police station) — your drafted homepage pair is in this class.
4. Hold **7–14 days** GSC for that URL before the next meta change.
5. Accept that US queries at pos 3 with 0% CTR will **not** be fixed by title polish.

### E. Grow the query classes that already convert clicks

From Astons Pages CTR:

| Already works | Lever |
|---|---|
| `/guides/first-24-hours-after-arrest` (~0.9%) | Depth, internal links from PA/custody journeys |
| `/timescales` (~0.7%) | Keep informational clarity; soft CTA after answer |
| `/about` (~2.5%) | Trust / entity — not a traffic engine |
| Brand queries | Protect NAP/entity consistency |

**Sources:** live SERP type match (informational guide vs solicitor firm SERP); SXO “right page type” logic without keyword myths.

### F. Boost actions after a click (CRO — separate funnel)

**UK / legal-specific sources (Tier B unless noted):**

- [Law Firm Marketing Agency CRO guide (UK)](https://lawfirmmarketingagency.co.uk/guides/conversion-rate-optimisation-cro-guide-for-law-firms/): four rates — visit→enquiry, enquiry→contact, contact→qualified, qualified→instruction; phone is primary ask for consumer matters; sticky call on crisis matters; measure each.
- [Legal Futures / Clerksroom Direct](https://www.legalfutures.co.uk/latest-news/direct-access-service-winning-work-mostly-from-solicitors-and-other-barristers): telephone follow-up raised enquiry→work conversion dramatically vs passive web interest (Direct Access context).
- Agency criminal-defence “website conversion” benchmarks (~3–9% visit→lead) — **directional only**, US-heavy blogs; use **own Vercel baselines** instead.
- Morphsites / Barrister Group case study: PPC-heavy; sticky/qualified landing pages — useful for “phone is the conversion,” not for copying ads strategy.

**UX / a11y sources:**

- NN/g: sticky chrome only if unobtrusive and useful; poor sticky hurts ([NN/g sticky headers](https://www.nngroup.com/articles/sticky-headers/) via secondary summaries).
- WCAG 2.2 target size ≥24×24 CSS px; Apple HIG ~44×44; Material ~48×48 for primary call controls.
- Baymard / form research: fewer unnecessary fields reduce friction; famous “120%” contact-form stat is a **tiny 2008 before/after** — treat as weak ([ChatForm source audit](https://chatform.in/form-statistics)). Astons form is already short (name, surname, phone, message) — **don’t strip for folklore**; fix abandon via clarity/speed/next-step copy (unlock).

**Astons-specific CRO implications (from Vercel):**

1. **Phone path wins** — keep call as primary on emergency/police journeys; track placement (`hero`, `header_mobile`, sticky if restored).
2. **book_click declining** Jun→Nov while Google visits held — investigate booker friction (`book_click` → `booking_completed` = 73 UV → 3 completed); intake follow-up may matter more than another button.
3. **Lead form:** 18 starts → 11 successes — healthy completion among starters; volume is the limit (qualified traffic), not field count.
4. **Do not** use on-site CRO to “fix” US SERP impressions — those people never arrive.

---

## 3. Prioritised programme (research → Astons)

### Tier 1 — Align measurement & stop chasing ghosts

1. GSC **Domain** property; report apex; maintain ignore-list dashboard (US-spell + selected solicitor head terms).
2. Weekly: non-junk CTR, Google visitors, call+WA+book UV (not raw site CTR).
3. Explicit **non-goals:** ranking for `dui lawyer` / US attorney SERPs; sitewide keyword-pipe titles; FAQ schema for CTR.

### Tier 2 — SERP alignment (clicks from people you can help)

1. Unlock homepage meta (human, UK/emergency, phone) — one URL — 14d readout.
2. Query→page audit for top UK non-junk queries: ensure police/guide/PA URLs outrank home where appropriate (content + links, not title spam).
3. One commercial URL meta at a time afterward (police station, first-24h, top PA) — defendant language; no barrister stuffing unless unlocked.
4. Soft UK clarity in visible leads where unlocked (England & Wales / London / police station) so snippets and humans agree.

### Tier 3 — Action boost (qualified visitors only)

1. Restore or redesign **mobile sticky Call** only if measured against current baseline (sticky was removed for a timed test) — NN/g-safe slim bar; large tap target; don’t cover form submit.
2. Close the **book** funnel: instrument/inspect booker open → complete; clerk-style phone follow-up on form leads (Clerksroom lesson).
3. Put soft contextual CTAs on pages that already get clicks (guides/timescales) after the answer — page-hero / no-lazy rules; no bolted scare cards.
4. Keep emergency number ubiquitous as `tel:` — primary conversion for criminal urgency.

### Tier 4 — Optional / weak / unlock-heavy

- `Content-Language: en-GB` header — low cost, uncertain Google effect; Bing-oriented history.
- Paid search only on URLs with proven call/WA (own MASTER-PLAN) — not a GSC junk fix.
- Fake US locale site / aggressive de-optimization — reject.

---

## 4. What will *not* align impressions and clicks

| Idea | Why rejected |
|---|---|
| More FAQ/HowTo/ratings schema | Own SCHEMA-LOCK + multi-source research; no CTR promise |
| Sitewide “high-intent” title rewrite | Failed once (`b521e34`); destroys measurement |
| hreflang without a second locale URL | Google docs: annotates *pairs*; won’t block US |
| Optimising home to rank better for solicitor SERPs | Entity mismatch; humans correctly skip |
| Judging CRO by sitewide GSC CTR | Funnel confusion |

---

## 5. Source register

### Tier A (vendor / standards)

- Google: title links, snippets, consolidate duplicates, redirects, localized versions, multi-regional sites  
- W3C WCAG 2.2 target size  
- Live Astons GSC + Vercel + HTTP checks (2026-12-09)

### Tier B (practitioner / case studies — directional)

- Search Triage, SearchConsole.ai, SEOAmy (GSC workflows)  
- SearchPilot YMYL / title CTR tests (healthcare location-first +0.7pp CTR — not legal-specific)  
- UK Law Firm Marketing Agency CRO guide; Legal Futures / Clerksroom  
- Lumar hreflang office hours; SERoundtable Bing geo-target removal  
- NN/g sticky headers (via reputable summaries); law-firm sticky-call practice articles  
- Baymard form-field research; ChatForm audit of viral form stats  

### Rejected as primary

- “Schema = more clicks” blogs  
- Inflated form-field % claims without methods  
- US criminal “15% conversion” marketing pages as Astons targets  

---

## 6. Immediate next unlocks (for Mahfuz to choose)

1. **Ship homepage SERP pair** (Lawyer + leverages draft) — measure `/` 14d.  
2. **Approve ignore-list + Domain GSC** reporting habit (ops, not code).  
3. **Sticky Call restore experiment** (UI unlock) vs current placements — Vercel UV.  
4. **Book funnel debug** (product) — why 73 book clicks → 3 completes.
