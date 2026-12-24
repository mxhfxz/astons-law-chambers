# Findings — Human + technical SEO balance

**Date:** 2026-11-21  
**Scope:** Explain ~31k impressions / ~75 clicks (28d) and a balance that is neither “robot titles” nor “ignore Google”.  
**Sources allowed:** Own GSC dumps, live code SERP inventory, Google Search Central primary docs, live SERP observation.  
**Sources rejected:** SEO blog “best practices”, keyword-density dogma, agent inventing titles.

Live GSC API was **not** available this session (`seo-google` auth scripts missing locally). Numbers below are: (A) user-stated current 28d; (B) recorded site GSC baseline `5a61128` / 2026-05-23.

---

## 1. Measured numbers

### Live GSC export — Last 3 months (Web), downloaded 2026-11-21

Source folder: `gsc-export-3mo/` (Filters: Search type Web, Date Last 3 months).

| Window | Clicks | Impressions | CTR | Impr-weighted position |
|--------|--------|-------------|---------|------------------------|
| Full ~92d (Chart.csv) | **306** | **165,073** | **0.185%** | **16.15** |
| Last 28d (Chart) | **75** | **30,720** | **0.244%** | **27.54** |
| May 2026 baseline 28d | 83 | 27,200 | 0.3% | 18.1 (GSC reported avg) |

Monthly (Chart): Aug 0.11% CTR → Sep 0.16% → Oct/Nov **0.28%**. CTR slightly better lately; impression volume peaked in Sep then fell.

### Devices (3mo) — critical split

| Device | Clicks | Impressions | CTR | Position |
|--------|--------|-------------|-----|----------|
| Mobile | 205 | 25,319 | **0.81%** | 21.23 |
| Desktop | 98 | **139,061** | **0.07%** | 15.14 |
| Tablet | 3 | 693 | 0.43% | 33.93 |

Desktop carries **84% of impressions** and almost none of the clicks. Mobile is where humans who care actually click.

### Countries (3mo)

UK: **96.1%** of impressions, **87.6%** of clicks (268/158,676 = 0.17% CTR).  
Non-UK: 6,397 impr / 38 clicks (0.59% CTR). US only 1,171 impr.  
→ The “foreign visits” feeling is **not** GSC’s impression pool; GSC is overwhelmingly UK. Non-UK is a thin slice (and Vercel bots/VPN can exaggerate it on-site).

### Pages (3mo) — homepage dominates junk impressions

| Page | Clicks | Impr | CTR | Pos |
|------|--------|------|-----|-----|
| `https://www.astonslaw.com/` | 125 | **103,656** | **0.12%** | **3.39** |
| `https://astonslaw.com/` (apex) | 51 | 47,737 | 0.11% | **44.84** |
| `/timescales` | 38 | 5,656 | **0.67%** | 7.62 |
| `/guides/first-24-hours-after-arrest` | 38 | 4,944 | **0.77%** | 9.25 |
| `/about` | 20 | 814 | **2.46%** | 21.16 |
| RUI insight | 11 | 671 | 1.64% | 17.02 |
| `/fees` | 5 | 273 | 1.83% | 5.49 |
| `/police-station-representation` | **0** | 37 | 0% | 13 |

**Homepage is page-1 (pos ~3.4 on www) with near-zero CTR.** That kills the “we’re only failing because we’re on page 2” story for the bulk of traffic. Apex host still ranks ~45 — www/apex split is a technical mess.

Pages with human CTR (guides, timescales, about, fees) prove people *will* click when the result matches a real need.

---

## 1b. Query anatomy (Queries.csv, top 1000 rows)

Tagging (multi-tag allowed) on the exported query table:

| Bucket | Query rows | Clicks | Impressions | CTR | Weighted pos |
|--------|------------|--------|-------------|-----|--------------|
| solicitor_lang (solicitor/lawyer/firm) | 755 | 40 | **117,166** | **0.03%** | 17.4 |
| defence_lang | 205 | 28 | 63,122 | 0.04% | 12.4 |
| barrister_lang | 82 | 1 | 2,814 | 0.04% | **49.0** |
| brand (aston/ghulam) | 8 | 18 | 929 | **1.94%** | 19.4 |
| police_arrest | 56 | **0** | 2,820 | 0% | 29.7 |

Brand exclusive CTR **1.94%** vs non-brand **0.03%**.

### Smoking gun — US-English queries at positions 2–4, zero clicks

| Query | Clicks | Impr | Pos |
|-------|--------|------|-----|
| `dui lawyer` | 0 | **27,952** | **3.65** |
| `criminal defense lawyer` | 0 | **21,996** | **2.57** |
| `criminal defense attorney` | 0 | **14,936** | **2.47** |
| `hire criminal defense lawyer` | 0 | 496 | 2.8 |
| `lawyers for drug charges` | 0 | 430 | 2.69 |

US-spelling-only query rows in export: **~65k+ impressions, ~0 clicks**.  
UK-spelling solicitor/defence/barrister rows still huge volume, still ~0.03–0.05% CTR.

So Google is **matching the site into American criminal-defence SERPs at strong positions**. Humans searching “attorney/DUI/defense” do not click a UK chambers. That alone can explain most of the desktop impression flood + homepage pos~3 + 0.12% CTR.

### Position bands (query table)

| Band | Impressions | CTR |
|------|-------------|-----|
| 1–3 | 40,549 | **0.05%** |
| 4–10 | 44,911 | 0.03% |
| 11–20 | 10,328 | 0.05% |
| 21+ | 46,628 | 0.06% |

**CTR does not improve when you rank #1–3 on these queries.** Classic proof of intent rejection, not “need better titles to rank higher.”

### What *does* get clicks (non-brand, ≥2 clicks)

Mostly London criminal solicitor/firm queries at positions ~25–50 with tiny volume — not the US-spelling monster queries. Guides/timescales win at page level, not in this anonymized query head.

---

## 1c. Prior May baseline (still useful)

| Window | Clicks | Impressions | CTR | Avg position | Source |
|--------|--------|-------------|-----|--------------|--------|
| ~May 2026, 28d | 83 | 27,200 | **0.3%** | **18.1** | `.project/seo-ctr-fix-1/findings.md` @ `5a61128` |
| ~Nov 2026, 28d (Chart) | 75 | 30,720 | **0.244%** | **27.54** weighted | This export |

**Interpretation:** Same disease, now with a sharper diagnosis: not only solicitor-intent pollution, but **US-query / wrong-jurisdiction pollution at page-1 positions**, plus www homepage soaking ~100k impr at pos 3.4 with 0.12% CTR.

### May GSC query evidence (hard)

| Query | Clicks | Impr | CTR |
|-------|--------|------|-----|
| `astons law` | 14 | 29 | **48.3%** |
| `ghulam humayun` | 2 | 22 | 9.1% |
| `criminal defence solicitor` | 1 | **557** | **0.18%** |
| `criminal defence lawyers` | 1 | 262 | 0.38% |
| `legal aid solicitors near me` | 1 | 85 | 1.18% |
| …solicitor / lawyers / firms language | most of top impr pool | | near-zero |

Recorded conclusion then (still the best evidence we have):

1. **Brand CTR is fine** when people search the name.  
2. **Top impression volume is solicitor/lawyer language**, not barrister/chambers language.  
3. **Avg position ~18 = page 2** for the bulk of impressions. Page-2 organic CTR is structurally low even with a perfect title.  
4. GSC showed **zero meaningful search intent** for stuffing “barrister” / “Direct Access” as the primary SERP signal (`1c3b614` context; week-2 plan).

---

## 2. Google’s own split (technical vs human)

From Search Central only:

| Layer | What Google says | Implication for Astons |
|-------|------------------|------------------------|
| **Crawl → index → serve** | Three stages; ranking uses many relevance/quality signals; Google does not sell rank ([How Search Works](https://developers.google.com/search/docs/fundamentals/how-search-works)) | Impressions = you are in the index and eligible to be shown. That is the “Google likes the site enough to show it” half. |
| **Title link** | Primary cue people use to **decide whether to click**; avoid stuffing / boilerplate; descriptive & concise ([Title links](https://developers.google.com/search/docs/appearance/title-link)) | Titles are a **human decision surface**, not a ranking lever. |
| **Meta description / snippet** | Can improve click quality/quantity; **does not affect ranking** ([2007 meta description post](https://developers.google.com/search/blog/2007/09/improve-snippets-with-meta-description); [keywords meta](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag)) | Descriptions are for humans on the SERP. Keyword lists in meta are less likely to be shown. |
| **Snippet content** | Often taken from **on-page text**, query-dependent ([Snippet docs](https://developers.google.com/search/docs/appearance/snippet)) | Page body that answers the query can matter as much as the meta tag for what humans read under the blue link. |

**Bias check:** Agency folklore that “CTR is a ranking factor you can hack with titles” is **not** what Google documents. Google documents CTR impact as **traffic**, not position. Own GSC already showed titles alone do not fix page-2 position.

---

## 3. Why impressions ≠ clicks (diagnosis ranked by evidence)

### A. Position (strong — measured)

Avg position **18.1** (May). Most impressions are below the fold of page 1. That alone explains a large share of a 0.2–0.3% site CTR.

### B. Query–entity mismatch (strong — measured + live SERP)

People search **solicitor / lawyer / firm**. Astons is a **chambers / Direct Access barrister**.

Live SERP check 2026-11-21:

- Query `criminal defence solicitor London` → organic results are **solicitor firms** (Stuart Miller, Cartwright King, Sonn Macmillan Walker, Berris Law…).  
- Query `criminal defence barrister London direct access` → **chambers / public-access pages** (25 Bedford Row, 5SAH, 3TG, Red Lion, 6KBW…).  
- Query `what to do first 24 hours after arrest UK` → **GOV.UK + Astons guide** already compete in that informational SERP.

So when GSC credits Astons with impressions on solicitor queries at weak positions, searchers see a result that does not match the mental model of “solicitor firm”. Low CTR is rational human behaviour, not “they hate the brand.”

### C. SERP copy still mostly robot stacks on non-home URLs (strong — code inventory)

Homepage (shipped 2026-11-21) moved toward human language. **Most commercial URLs still carry `b521e34`-era stacks**, e.g.:

- `Criminal Defence Barrister London | Direct Access Counsel`  
- `Direct Access Criminal Barrister London | No Solicitor Needed`  
- `Violent Crime Barrister London | Assault, GBH & Affray Defence`  
- Contact / practice hub still “Barrister London” pipes  

That conflicts with:

- Own GSC: solicitor/lawyer language dominates impressions; barrister/Direct Access intent was weak.  
- Google: avoid keyword stuffing; titles should help humans decide.  
- Project hard rule: no inventing “barrister” into SERP; no sitewide keyword pipes without exact unlock.

**Note:** May CTR-fix docs briefly argued `[Direct Access]` brackets to *filter* solicitor searchers. Later project research (`week-2-plan.md`) and `1c3b614` say Direct Access / barrister are **not** how defendants search. Treat the bracket theory as **superseded by own GSC**, not as current strategy.

### D. “People don’t care for the site” as a landing-page problem (weak for *SERP* CTR)

SERP CTR is decided **before** the visit. On-site UX/CRO can kill conversion after the click; it cannot explain 31k impressions → 75 clicks by itself. Separate the funnels:

1. **SERP → click** (title, snippet, position, intent match)  
2. **Click → contact** (page UX, trust, CTAs) — CRO track  

Do not fix (1) with (2) or vice versa without measurement split (already in week-2 plan: GSC for SERP, Vercel for on-site).

---

## 4. What technical SEO already did right (evidence)

- Large impression volume ⇒ crawl/index/serving eligibility is working.  
- Brand queries CTR ~48% ⇒ entity recognition works when intent is navigational.  
- Guides can appear in informational SERPs alongside GOV.UK (observed for first-24-hours).  
- Schema cleanup (remove orphan FAQ + self-serving aggregateRating from layout) aligns with Google structured-data policies; FAQ rich results deprecated 2026. That protects **rich-result risk**, not CTR.  
- robots allow-list for AI crawlers is a **discovery** bet, not a CTR fix.

---

## 5. Balance framework (no invented titles)

### Technical half (keep / deepen)

| Priority | Action | Why (evidence) |
|----------|--------|----------------|
| T1 | Hold crawl health: sitemap, 200s, no accidental `noindex` on money URLs | How Search Works |
| T2 | Push **page-1 eligibility** only for queries where a chambers/guide is the honest answer (police station, first 24h, voluntary interview, direct access explainers, fees transparency) | SERP type match; SXO page-type logic without keyword myths |
| T3 | Do **not** expect title/meta edits to move average position | Google: descriptions don’t rank; own GSC: titles ≠ page-1 |
| T4 | One URL meta change at a time; 7–14d GSC readout | week-2 plan; avoid `b521e34` measurement failure |

### Human half (SERP as a person reading results)

| Priority | Action | Why (evidence) |
|----------|--------|----------------|
| H1 | Measure **brand vs non-brand** CTR separately in GSC | Brand already works; site CTR is dragged by non-brand page-2 solicitor pollution |
| H2 | For high-impr / near-zero-CTR queries: ask “would a scared defendant click this blue link?” — if the title screams a different profession than they typed, CTR stays floor | May query table + live solicitor SERP |
| H3 | Prefer defendant language already in the impression pool (**criminal defence**, **lawyer**, **police station**, situation nouns) over BSB jargon in titles — **only with exact user unlock** | Own GSC intent; copy/SERP locks |
| H4 | Align **visible H1 / lead** with what Google may pull into snippets | Snippet docs: on-page content often feeds the snippet |
| H5 | Grow pages that win **informational** SERPs (guides) and **chambers-shaped** commercial SERPs — not fight solicitor SERPs for page-1 as a fake firm | Live SERP consensus |

### Explicit non-goals (anti-bias)

- No sitewide “high-intent” title rewrite.  
- No stuffing “barrister” / “Direct Access” because an SEO skill suggested density.  
- No claiming CTR hacks improve rankings.  
- No treating non-UK bot/VPN noise as SEO success.

---

## 6. Immediate measurement requests (to replace May dump)

In GSC (last 28 days), export or screenshot:

1. Performance → total clicks / impr / CTR / position.  
2. Queries sorted by impressions (top 25) with CTR.  
3. Pages sorted by impressions with CTR.  
4. Filter queries containing `solicitor` vs `barrister` vs `astons` vs `police` / `arrest`.  
5. Page `/` only: 14d before vs after 2026-11-21 title change (once Google shows the new title).

Until that refresh, strategy must assume the May mismatch + page-2 story still holds — because the headline CTR math has not changed.

---

## 7. Verdict on the user’s assumption (updated with 3mo GSC)

> “Google likes the site, but people don’t care for it.”

**Revised with hard data:**

- Google **over-matches** the site into queries humans will not click: especially **US** criminal-defence language (`defense` / `attorney` / `dui`) at positions **2–4**, plus UK **solicitor** language.  
- When the query matches a real need (first 24 hours guide, timescales, fees, about, brand), **people do click** (0.7–2.5% CTR).  
- Homepage www at **pos 3.4 / 0.12% CTR** is the clearest “shown but refused” signal — not a ranking shortage.

**Balance (evidence-ordered):**

1. **Technical:** Fix www vs apex homepage split; investigate why US-spelling queries get page-1 impressions (locale/hreflang/content language signals — research next, no blind hacks).  
2. **Human SERP:** Stop optimizing for solicitor/US-lawyer SERPs; double down on pages that already earn clicks (guides, timescales, fees, police-station content depth).  
3. **Titles:** One URL at a time, defendant-language unlocks only — titles cannot fix US-query pollution at pos 2 with 0% CTR.  
4. **Do not** chase more impressions of the same junk; the site already has too many of the wrong kind.
