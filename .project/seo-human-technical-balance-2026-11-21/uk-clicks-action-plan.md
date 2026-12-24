# UK clicks plan — November 2026

**Goal:** More **UK humans clicking** results that can lead to contact — not more impressions of any kind.  
**Evidence base:** GSC 3mo export (2026-11-21), Google Search Central docs current as of late 2025/2026, live site inventory.  
**Out of scope:** Invented title strings, keyword stuffing, “rank for everything,” fake SEO blogs.  
**Stress test:** See `plan-stress-test.md` (2026-11-21). **Do not treat this plan as a proven conversion pipeline** — several growth claims failed challenge; safety rails held.

---

## Reality check (from your GSC)

| Fact | Implication |
|------|-------------|
| 72k+ impr on US-spelling queries (`defense` / `attorney` / `dui`) at **pos ~2–4**, ~0 clicks | Google already “likes” you for the **wrong** SERPs. More ranking work there wastes effort. |
| `www` home: **103k impr, pos 3.4, 0.12% CTR** | Page-1 visibility ≠ clicks. Homepage SERP is refused for most of those queries. |
| Guides / timescales / fees / about: **0.7–2.5% CTR** | Humans click when the result matches a UK situation. |
| Brand CTR high; police-station page ~**0 clicks / 37 impr** | Emergency commercial intent is almost invisible in Search. |
| GSC country targeting for `.com` | **Removed Sep 2022** — no switch to “UK only” ([Support](https://support.google.com/webmasters/answer/12474899)). |
| Desktop 0.07% CTR vs mobile 0.81% | Junk impression mass is desktop-heavy. |

**North star metric (UK):**  
Clicks from GSC with country = United Kingdom on URLs that historically convert (guides, timescales, fees, police station, home brand) — **not** total impressions.

---

## What Google says you can still do (2026)

From [multi-regional docs](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) + [helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) + [titles](https://developers.google.com/search/docs/appearance/title-link) + [canonicals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls):

1. **Locale signals** (not exact science): ccTLD, hreflang, local address/phone, local language/currency, links from local sites, Business Profile. Google **ignores** `geo.` meta tags.  
2. **hreflang** tells Google which *version* of a page is for which audience; language of the page is detected by algorithms, not by `lang=` alone.  
3. **Titles/descriptions** affect **whether people click**, not position.  
4. **People-first YMYL content** (criminal defence is YMYL): trust, expertise, pages that satisfy the query so the user doesn’t bounce back to Search.  
5. **Consolidate duplicates** with **301 + canonical** so signals and metrics aren’t split (`www` vs apex is a measured problem for you).

---

## Priority stack (evidence → action)

### P0 — Technical hygiene that unblocks clean UK measurement

| # | Action | Why | Effort | Risk |
|---|--------|-----|--------|------|
| P0.1 | **Verify host consolidation.** Vercel already has `www` → `astonslaw.com` **308**. Yet GSC still attributes **103k impr** to `www` (pos 3.4) vs apex (pos 44). Audit: live redirect headers, absolute canonicals to `https://astonslaw.com/...`, sitemap host, internal links — then Request indexing on apex home. | Split metrics + weak apex position while www still “wins” in the report. Google: redirects + consistent canonicals consolidate signals. | Low | Low |
| P0.2 | Prefer **Domain** property in GSC (`sc-domain:astonslaw.com`) so www/apex aren’t double-counted in your head. | Cleaner UK click tracking. | Low | None |
| P0.3 | Audit schema/`layout` marketing strings that say **“lawyers”** (US mental model) vs chambers/UK defence. | Soft: may encourage US-lawyer query matching; also conflicts with copy rules. Change only with unlock. | Low | Copy lock |

**Do not expect P0 to delete US impressions overnight.** It consolidates authority and stops lying to yourself in analytics.

### P1 — Be shown for UK situations that already convert clicks

These pages already prove UK humans click. Goal: **more impressions *and* CTR on these**, not on `dui lawyer`.

| URL | 3mo CTR | Pos | UK conversion role |
|-----|---------|-----|--------------------|
| `/guides/first-24-hours-after-arrest` | 0.77% | ~9 | Panic / family after arrest → call |
| `/timescales` | 0.67% | ~7.6 | Process anxiety → instruct |
| `/fees` | 1.83% | ~5.5 | Cost anxiety → call/book |
| Insights (RUI, first hearing) | 1.6–2.4% | ~9–17 | Mid-funnel education → contact |
| `/about` | 2.46% | ~21 | Trust check |

**Actions (people-first, Google-aligned):**

1. **Internal links** from home + practice hubs → these URLs with human anchor text (situation language). Strengthens crawl + relevance without new meta.  
2. **Expand guide cluster only where SERP is informational** (arrest rights, voluntary interview, RUI, first hearing) — you already compete near GOV.UK for first-24h. That is a **chambers-honest** SERP type.  
3. **Police station page:** 37 impr / 0 clicks is a product-market failure in Search. Treat as **rebuild relevance** (content depth, UK custody language, NAP/24/7 clarity on-page) so Google can show it for UK “police station” / “arrested” intents — **not** by stuffing titles. Measure: UK impr + CTR on that URL.  
4. **Do not** invest in thin practice-area URLs sitting at pos 50–80 with 0 clicks (county lines, PWITS, youth, sexual offences, etc.) until winners are stronger. Google’s helpful-content guidance warns against producing lots of pages hoping some rank.

### P2 — Human SERP copy (clicks), one URL at a time

Google: title is often the **primary click decision**. Your own GSC: brand titles work; robot stacks on PA pages don’t create clicks.

| Order | URL | Why first |
|-------|-----|-----------|
| 1 | `/` | Already shipped human title 2026-11-21 — **hold 14d GSC** before next |
| 2 | `/guides/first-24-hours-after-arrest` | Already earns clicks; human title may lift CTR further |
| 3 | `/timescales` | Same |
| 4 | `/fees` | Same |
| 5 | `/police-station-representation` | After content is worth clicking |

**Rules (project locks + Google):**

- User states **exact** new title/description.  
- No “Barrister London | Direct Access | …” pipes.  
- Prefer language that appeared in **clicked** UK queries only when honest: e.g. situation nouns, London, criminal defence — **not** pretending to be a solicitor firm.  
- One URL → wait 7–14d → next.

### P3 — UK locale signals (reduce wrong-country *serving*, modest expectation)

| Lever | 2026 status | Fit for Astons |
|-------|-------------|----------------|
| GSC “target UK” | **Gone** | N/A |
| `.co.uk` ccTLD | Strong geo signal | Optional long-term; migration cost high; only if business wants it |
| `hreflang="en-GB"` self-ref | Supported; helps version matching when alternates exist | Worth testing as **self-referential en-GB** on canonical host — **do not invent a fake en-US site**. Expect **partial** help at best; Google detects language algorithmically |
| On-page UK signals | Documented | Already have London NAP, `lang=en-GB`, £ fees, BSB — keep consistent; avoid US spelling on page (`defense`, `attorney`) |
| GBP / UK phone format | Documented | Keep |
| Google Business Profile | Documented signal | Confirm NAP matches site; UK categories |
| Links from UK sites | Documented | Chambers directories, Legal 500 if accurate, local citations — slow |

**Honest limit:** A `.com` English site will keep getting some US-query impressions. Success = **UK click growth on converting URLs**, even if absolute US impr stays noisy.

### P4 — What not to do (anti-bias)

| Temptation | Why reject |
|------------|------------|
| Stuff “barrister” / “Direct Access” into all titles | Own GSC: weak intent; Google: stuffing; project lock |
| Chase page-1 for `criminal defence solicitor` as if you were a firm | Solicitor SERPs are owned by solicitor firms; clicks that do come are confused intent |
| Mass-publish more offence subpages for “coverage” | Helpful-content: search-engine-first sprawl; your GSC shows those URLs dead |
| Buy links / cloaking / AI bulk pages | Spam policies; YMYL risk |
| Block US with robots/IP | Google crawls from US IPs; locale-adaptive blocking breaks crawling ([locale-adaptive docs](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages)) |
| Expect title alone to create police-station demand | Page has almost no impressions; content/relevance first |

---

## Conversion layer (after the click) — UK only

Search clicks only matter if they call/WhatsApp/book.

| Signal | Source |
|--------|--------|
| Mobile already CTR 10× desktop in GSC | Mobile SERP + mobile site path is the commercial priority |
| CRO work (hero CTAs, charm, sticky off under lead heroes) | Keep measuring **GB** Vercel contacts, not global visitors |
| Guide → contact path | Ensure every winning guide has clear Call/WA without inventing copy |

---

## Recrawl / “delist” risk — what is safe after the last refresh

**Context:** A prior whole-site refresh left Astons with ~2 months of near-zero visits. That pattern matches Google’s documented behaviour after **many things change at once** (URLs + layout + content + titles): temporary ranking fluctuation while systems reassess the site — on YMYL this can last weeks to months. That is usually **not** a manual delist; it is re-evaluation. Still: treat “looks like a new site” as the failure mode to avoid.

Google’s own site-move guidance: **change only one thing at a time**; expect temporary fluctuation for significant changes; permanent redirects do not erase PageRank when done correctly ([site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)). Traffic-drop debug: avoid radical changes on pages that already perform; large drops after big site edits can take **weeks to months** to settle ([debug drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)).

### Safe now (no “new site” signal) — ~40% of the plan by impact

| Item | Why safe |
|------|----------|
| P0.2 GSC Domain property / UK+winner filters | Reporting only. Zero crawl change. |
| Baseline UK clicks on winners (export, filters) | Measurement only. |
| **Internal links** home → guides / timescales / fees / police | Additive HTML; same URLs; same titles. |
| CRO already shipped (charm, sticky, banner) | On-page UX; does not rewrite indexed copy/titles sitewide. |
| Hold home title 14d; measure | Observing, not changing. |
| Confirm GBP NAP matches site | Off-site / Business Profile. |

### Safe if **one URL at a time** + your exact unlock — ~30%

| Item | Guardrail |
|------|-----------|
| P2 one human title (guide → wait 7–14d → next) | **Never** batch titles. Home already changed — stop until readout. |
| Police-station **content deepen** on that URL only | Expand relevance; do not rename URL; do not touch other PA pages. |
| Soft schema wording (“lawyers”) on unlock | One layout string; not a content rewrite. |

### Careful — can look like a mini site-move if botched — ~15%

| Item | Guardrail |
|------|-----------|
| P0.1 absolute canonicals + sitemap → apex | Redirect **already** www→apex (308). Do **not** flip preferred host again. Only align tags/sitemap to the host Google should keep. Verify live `308`/`301` before touching tags. Watch GSC Coverage 14d. |
| Self-ref `hreflang en-GB` | After host tags stable; one deploy; no fake en-US alternate. |

### Do **not** run in this 90d if the goal is “no refresh trauma” — ~15% deferred

| Item | Why |
|------|-----|
| Mass title/meta rewrite across practice areas | Exact failure mode of the last refresh. |
| Rebuild / republish many thin offence pages | Sitewide content churn + helpful-content risk. |
| URL path renames or CMS/layout swap | Site move. |
| `.co.uk` cutover | Full migration; weeks of fluctuation by design. |
| Blocking US / robots games | Crawl breakage risk. |

### Practical answer

**You can do most of the plan that actually drives UK clicks without inviting another 2‑month quiet period** — if you stick to: measure → links → one title → one weak page’s content, and treat P0 host tags as a **verify-and-align** pass, not a host flip.

**You should not** treat the 90-day list as a single sprint that touches every page’s SERP + body + structure together. That is what prompted the last drought.

---

## 90-day sequence (recommended)

**Days 0–14**

1. Ship **www↔apex 301 + canonical alignment** (P0.1).  
2. Do **not** change more titles until home 14d readout.  
3. GSC custom filter: UK + pages = guides/timescales/fees/police — baseline clicks.

**Days 14–45**

4. Unlock + ship **one** human title on the best guide (exact string from you).  
5. Strengthen **police station** main content for UK custody searchers (copy unlock if needed).  
6. Internal link pass from home → winners (no new components; existing patterns).

**Days 45–90**

7. Next meta URLs only if prior CTR up or flat at same/better UK position.  
8. Optional: self-referential `hreflang en-GB` after host consolidation.  
9. Re-export GSC 3mo: compare UK clicks on winner URLs vs US-spelling query impr (hope: winners up; US junk may linger).

---

## Success criteria (UK)

| Metric | Pass | Fail |
|--------|------|------|
| UK clicks on `/guides/first-24-hours-after-arrest` + `/timescales` + `/fees` + `/police-station-representation` (28d) | Up vs prior 28d | Flat/down after P0–P1 |
| Homepage CTR (preferred host only) | Up or impr down with clicks stable (less junk) | Clicks down |
| US-spelling query impr | Nice-to-have down; **not** required for pass | Obsessing over this alone |
| Contacts (Vercel GB call/WA/book) | Up or stable | Down after SERP/UI changes |

---

## Open decisions for you (no code until unlocked)

1. Confirm you’re happy with **apex** as canonical (Vercel already 308s www → apex) — then we harden absolute canonicals/sitemap.  
2. After home 14d: exact title string for first-24h guide?  
3. Police station: content unlock vs leave copy and only link/schema hygiene?  
4. Long-term: any appetite for **astonslaw.co.uk** → `.com`, or stay `.com` + en-GB signals only?
