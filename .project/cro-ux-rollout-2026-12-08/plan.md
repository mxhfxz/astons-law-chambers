# CRO / UX / layout research → sitewide rollout plan

**Date:** 2026-12-08  
**Source of truth for patterns:** Driving sub-pages (drink / drug / totting / EH) + mid-page instruct research  
**Constraint:** Copy / SERP / schema locks. OOP styleguide. Tandem diffs. No invent.

---

## 1. What “the new research” actually is

Six transferable patterns (not one blob):

| # | Pattern | What shipped on driving | Reusable without new design? |
|---|---|---|---|
| A | **Mid-funnel instruct block** | `showInstructBlock` → “Why Astons Law Chambers” after educational stack, before Get in touch / FAQ; folds DA footer | Yes — already in `pa-detail` + renderer |
| B | **Aside Related articles** | `asideArticles` + Guides card where custody | Yes — field + renderer exist |
| C | **Internal links in body** | `[label](/path)` via `rich()` | Yes — any PA/sub string that uses `rich()` |
| D | **CRO top / depth below** | Distinct `heroLead` + urgency `context` callout; legal chunking via lists/prose/`detailSections` | Partially — structure yes; **copy unlock** per page |
| E | **Extra H2 chunks when two slots aren’t enough** | `detailSections` (EH only so far) | Yes — field exists; use only when IA needs it |
| F | **Research currency + no will-do claims** | Dec 2026 last-updated; educational stack ≠ Astons playbook | Process rule — applies to any legal rewrite |

Non-transferable / already home-specific:

- Homepage trust band 50/50 (“Who We Are”) — different job; do **not** rename to “Why Astons…”
- Driving-specific aside lists (Mag Court / DA insights) — swap per cluster
- Station Guides card gating (`NO_STATION_SCENARIO`) — keep as-is

---

## 2. Fit by page type (verdict matrix)

### 2.1 Practice-area **parents** (`lib/practice-areas.ts` → `pa-detail`)

| Page | A Instruct | B Aside articles | C Internal links | D Hero lead + CRO top | E detailSections | Priority |
|---|---|---|---|---|---|---|
| `driving-offences` | **Yes** — hub before sub-grid or after? Prefer **after sub-grid / process**, same pre-FAQ slot | Yes — link 4 subs + Mag Court insights | Yes — into drink/drug/totting/EH | Yes if rewrite unlocked | Only if hub grows topic H2s | **P1** |
| `violent-crimes` | Yes | Yes — ABH/GBH/knife/DA/robbery + custody insights | Yes | Hardcoded family lead exists; per-page distinct lead optional | Rare | **P1** |
| `drug-offences` | Yes | Yes — PWITS/supply/county lines + RUI/pre-charge | Yes | Unlock | Rare | **P1** |
| `fraud` | Yes | Yes — Crown Court trial insight, DA, fees | Yes | Unlock | Maybe (complex case types) | **P2** |
| `sexual-offences` | Yes (careful tone) | Yes — custody + Mag/Crown insights | Yes | Unlock | Rare | **P2** |
| `youth-crimes` | Yes | Yes — Youth Court notes + Mag insight | Yes | Unlock | Rare | **P2** |
| `criminal-defence` | **Evaluate** — may already feel like product/about; instruct can duplicate `/about` / private-defence | Yes — private-defence, DA, litigation | Yes | Careful | No | **P2** |
| `inquests` | **Soft / optional** — different buyer (family); still “who handles this” | Guides? fewer crime insights; About/fees/DA | Yes | Unlock if rewrite | Rare | **P3** |

**Default for all PA parents:** flip `showInstructBlock: true` is a **one-line wiring** change; body copy for D/E still needs unlock if rewriting.

### 2.2 Practice-area **subs** (non-driving)

| Cluster | A | B | C | D | E | Priority |
|---|---|---|---|---|---|---|
| Violent: abh, gbh, knife-crime, domestic-abuse, robbery | Yes (same shared instruct HTML) | Cluster-curated + custody guides already via slug | Cross-link siblings + Mag/Crown insights | **heroLead missing** today — biggest CRO gap vs driving | Only if dual legal routes | **P1** |
| Drugs: possession-with-intent, drug-supply, county-lines | Yes | Pre-charge, RUI, drop-charges, Mag Court | Sibling + parent | heroLead missing | Rare | **P1** |

### 2.3 Product / conversion pages (HTML sections, not PA renderer)

| Page | Apply? | How |
|---|---|---|
| `/private-criminal-defence` | **Mostly done** | Already has Who/DA/litigation IA. Optional: align H2 to “Why Astons…” only if you unlock; aside already has related insights |
| `/direct-access` | Partial | Instruct redundant (page *is* the instruct). Apply **C** + **B** heavily |
| `/authorised-to-conduct-litigation` | Partial | Same as DA — depth page; internal links + related insights |
| `/police-station-representation` | Strong **B+C+D** | Emergency CRO already; add Related insights (no-comment, first-24, RUI); mid-page “Why Astons” **optional** (urgency page — don’t delay Call) |
| `/legal-aid`, `/fees` | Soft **C+B** | Trust block low value (already compliance/product). Link out to private-defence / DA |
| `/about` | **Do not** paste instruct | About *is* the deep trust page; link *into* it from A |
| `/contact` | No | Conversion only |
| Home | **Do not** rename Who We Are | Optional: more internal links in Useful Information; charm already CRO |

### 2.4 Insights & guides

| Surface | A Instruct | B Related | C Links | D CRO top |
|---|---|---|---|---|
| Insights article | **No** (aside Contact already) | **Yes** — many still use default Guides/Criminal defence; curate per article like private-defence | **Yes** — into PAs + today’s articles | Hero is title; optional lead already in MD |
| Guides | No mid-page instruct (urgency) | Related to insights/PAs | Yes | Already CRO-led |

### 2.5 Legal chrome (complaints, privacy, terms, timescales)

**None of A/D/E.** Light **C** only where a term points at a real page. Schema/copy locks still apply.

---

## 3. What applies “for free” vs what needs unlock

### Free / low-risk (wiring only — no new marketing copy)

1. `showInstructBlock: true` on remaining PA/sub pages that use `pa-detail`  
   - Reuses the **same** approved paragraph stack already shipping on driving  
   - Folds DA footer the same way  
2. `asideArticles` curated lists per cluster (labels = existing page titles only)  
3. `rich()` internal links that only wrap **existing phrases** → existing URLs (no wording change)

### Needs your exact copy unlock

1. New / rewritten `heroLead` per page (driving proved recycle fails)  
2. Rewritten `definition` / `situation` / process / actions / FAQs for CRO+SEO balance  
3. New `detailSections` headings + body  
4. Changing instruct H2 anywhere else (already set to “Why Astons Law Chambers”)  
5. Any SERP title/description touch — **out of scope** unless unlocked separately  
6. New schema types — **out of scope**

### Needs styleguide unlock (stop and ask)

- Different instruct layout (50/50 trust band inside PA column, cards, portraits)  
- New aside card skins  
- Moving Get in touch relative to FAQ on non-context pages in a new way  

Current instruct = Body H2 + prose + link list — **already OOP**.

---

## 4. Recommended rollout waves

### Wave 0 — Document & freeze the recipe (½ day)

- Styleguide note: PA instruct block path + H2 string + fold-DA rule + `asideArticles`  
- Cluster aside presets in one place (like `DRIVING_ASIDE_ARTICLES`) for violent / drugs / fraud  
- Do **not** change homepage Who We Are

### Wave 1 — Wiring wins (1–2 days, minimal copy risk)

**Enable on all remaining `pa-detail` pages:**

- `showInstructBlock: true`  
- Cluster `asideArticles`  
- Surgical `rich()` links (sibling PAs, `/direct-access`, `/private-criminal-defence`, Mag Court / DA insights)

**Order:** violent subs → drug subs → parent hubs (violent, drug, driving parent) → fraud / sexual / youth → criminal-defence / inquests last.

**Exit:** every PA/sub has mid-page Why Astons + Related aside; no SERP/schema edits.

### Wave 2 — CRO hero leads (copy unlock required)

- Distinct `heroLead` per violent + drug sub (same rules as driving: licence/custody stake, Direct Access line, no recycled solicitor lead)  
- Parents get a hub lead that points at children, not a fake emergency

**Exit:** no PA detail without a page-specific lead (except intentional shared family lead).

### Wave 3 — Content depth pass (largest; unlock per page)

Reuse driving method per page:

1. Research currency (last updated 2026)  
2. CRO top: callout + what-defence-looks-at  
3. Depth: process / FAQs / optional `detailSections`  
4. Internal links while rewriting  
5. No Astons will-do in educational stack  

**Order by intent/traffic (adjust with GSC):** knife / domestic / ABH / GBH → PWITS / supply → fraud → sexual → youth → inquests.

### Wave 4 — Insights / guides / product glue

- Backfill `related:` frontmatter on insights (today’s + Mag Court cluster)  
- From insights → PA links in body (where missing)  
- Police-station + DA + litigation pages: Related asides + cross-links only  
- Charm bar: extend `PA_RELATED` for driving/violent with new insights (titles already exist)

### Wave 5 — Measure (ongoing)

- Track: `practice_area_aside`, `practice_area_get_in_touch`, hero Call/Book, mid CTA  
- Compare driving (has A+B+C) vs violent before Wave 1 vs after  
- Do **not** use rankings alone to rewrite SERP

---

## 5. Page-by-page “do / don’t”

| Do | Don’t |
|---|---|
| Same instruct HTML sitewide on PA details | Invent a second trust skin |
| Curate 4–6 aside links max | Dump all 11 insights on every page |
| Link first mention of a concept | Pepper every sentence with links |
| Instruct **before** Get in touch / FAQ | Instruct in hero or only after FinalStrip |
| Keep Guides for custody pages | Put arrest guides on totting/EH/inquests |
| Fold DA footer when instruct on | Duplicate long DA blurb + instruct |
| Ask before heroLead / body rewrites | “Improve” copy for SEO while wiring |

---

## 6. Effort estimate (honest)

| Wave | Effort | Copy unlock? | Est. impact |
|---|---|---|---|
| 0 Recipe docs | S | No | Consistency |
| 1 Instruct + aside + links | M | No (wiring) | Mid-funnel trust + crawl paths |
| 2 Hero leads | M | **Yes** | Above-fold CRO |
| 3 Depth rewrites | L per page | **Yes** | Rankings + assisted conversions |
| 4 Insight/product glue | M | Mostly titles exist | Internal PageRank / journeys |
| 5 Measure | S ongoing | No | Learn what to deepen next |

**Rough share of research that applies elsewhere:**

- **~70%** of the *system* (placement, aside, rich links, instruct, chunking) → most PA/sub pages  
- **~40%** of the *driving-specific content craft* → only where you unlock rewrites  
- **~20%** → insights/guides/product (B+C mainly)  
- **~0%** → legal chrome / inventing new UI

---

## 7. Decision needed from you

1. **Wave 1 go-ahead?** Enable `showInstructBlock` + cluster asides + surgical links on all remaining PA/sub — no body rewrite.  
2. **Wave 2:** which cluster first for new `heroLead` strings (you supply exact lines)?  
3. **Wave 3:** which single non-driving page is next for full CRO/SEO rewrite (like EH)?

Until then: driving remains the reference implementation; nothing else changes.
