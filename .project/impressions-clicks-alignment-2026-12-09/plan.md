# Plan — most effective path: impressions ↔ clicks ↔ actions

**Date:** 2026-12-09  
**Evidence base:** GSC 16mo + 3mo + 28d; Vercel Web Analytics (May 30→Dec 9); alignment research (`findings.md`); project locks (SERP / schema / copy / no-lazy).  
**North star:** More **qualified** Google arrivals and **contacts** — not more raw impressions.

---

## Strategy in one paragraph

Your site is already *eligible* to be shown. The damage is **wrong shows** (US spell historically; solicitor + white-collar hire/cheap recently) and a **thin but real** qualified stream that you under-convert on the book path. The effective route is: (1) stop managing vanity CTR, (2) harvest clicks only where humans already prove they’ll click, (3) convert every qualified visit harder — especially **phone** and the **broken book funnel** — (4) only then expand SERP copy URL-by-URL. Schema theatre and sitewide title rewrites are off the table.

---

## Scoreboard (use this every Friday — replace sitewide CTR)

| # | Metric | Why |
|---|---|---|
| S1 | GSC clicks (28d) | Absolute demand captured |
| S2 | **Non-junk** impression share (28d) | US-spell + ignore solicitor head + white-collar hire/cheap — *falling share is good* |
| S3 | Non-junk CTR (28d) | Human SERP quality on salvageable queries |
| S4 | Vercel Google-referrer visitors (7d / 28d) | Arrivals, not shows |
| S5 | Site contacts UV: `call_click` + `whatsapp_click` + `lead_form_success` + `booking_completed` | Money metric (week-0 definition) |
| S6 | Book funnel: `book_click` UV → `booking_completed` UV | Biggest on-site leak (73→3 lifetime) |

**Ignore as a goal:** raw site CTR, raw impressions, desktop CTR dragged by junk.

**GSC ops:** Prefer **Domain** property `astonslaw.com`. Export Queries 28d monthly. Maintain ignore-list in a simple sheet/note.

---

## Phase 0 — Measurement hygiene (days 1–2, no product risk)

**Why first:** Without S2–S6 you will misread every later win (Oct–Nov “CTR up” was mostly fewer junk shows).

1. Confirm GSC Domain property + apex canonical habit (www→apex already live).
2. Build ignore-list v1: `defense|attorney|dui` + high-impr solicitor heads with CTR≈0 + `white collar` / `hire … lawyer` junk.
3. Friday template: paste S1–S6 from GSC + Vercel.

**Done when:** One Friday report exists with non-junk vs junk split.

---

## Phase 1 — Convert people you already get (highest ROI on actions)

**Why before more SEO:** ~821 Google visitors since late May produced only ~65 call UV and **3** booking completes. Fixing leakage beats hunting more of the same traffic.

### 1A. Book funnel autopsy (this week)

**Data:** `book_click` UV 73 → `booking_completed` UV 3 (~4%).

Actions:

1. Trace live path: Book CTA → Cal embed/modal → complete (desktop + mobile).
2. Log failures: script block, modal never opens, double-click, timezone, “request sent” vs true complete event.
3. Ensure `booking_completed` fires on the real success state (webhook preferred if available).
4. Only after instrumentation is trustworthy: simplify one friction point (one change).

**Unlock:** none for diagnosis; UI/copy change needs unlock if visible strings move.

**Pass:** book_click→completed rate materially up over 14d, or clear root cause documented.

### 1B. Phone as primary contact (this week + 14d test)

**Data:** Criminal urgency + UK CRO research + your own call/WA volume; sticky was removed for a timed test.

Actions:

1. Baseline 14d: call UV by placement (`hero`, `header_mobile`, sticky if any, etc.).
2. Unlock decision: restore **slim mobile sticky Call** (NN/g-safe: doesn’t cover form submit; ≥44px tap) **or** strengthen the already-winning placement only.
3. Do **not** add scare cards / bolted CTAs on educational pages.

**Pass:** call UV flat or up vs prior 14d; no drop in form success.

### 1C. Form lead → human follow-up (ops, parallel)

**Data:** Clerksroom Direct — phone follow-up converted Direct Access interest; you have 11 form successes with low volume.

Action: same-day call-back SOP for `lead_form_success` (clerk/barrister). Not a frontend task — biggest instruction lift per enquiry.

---

## Phase 2 — Harvest clicks where GSC already proves humans click

**Why:** Guides / timescales / about / brand crush homepage junk CTR. 28d clicks already lean situational (`widgery`, Crown Court length, London criminal) — grow *those* surfaces.

### 2A. Homepage SERP only (one URL — first meta unlock)

**Draft (awaiting your exact unlock to ship):**

- Title: `Astons Law Chambers | Emergency Criminal Defence Lawyer`
- Description: `24/7 police station representation and emergency defence. Astons Law Chambers leverages nearly 20 years of case experience to support you. Call 07922 247 999.`

**Why home first:** Still majority of page impressions historically; human UK/emergency framing helps salvageable queries without chasing `dui lawyer`.

**Rules:** Ship **only** this URL. Hold **14 days**. Measure S1/S3/S4 for `/` (apex). No other meta in parallel.

### 2B. Right-page for right query (content architecture — not title spam)

**Problem:** Home soaks head terms; matter/guide URLs under-earn.

Actions (per URL, research-first, no lazy clone):

1. From 28d + 3mo queries that got clicks or near-clicks: map each to the **best existing URL** (police station, first-24h, timescales, legal-aid, PA).
2. Strengthen that URL: internal links from hub/PA/custody journeys; H1/lead already locked unless you unlock copy.
3. Goal: Google picks the guide/PA over home for situational queries.

**Do not:** create thin doorway pages for solicitor terms.

### 2C. Next SERP unlocks (only after 2A readout) — ordered by evidence

| Order | URL | Why |
|---|---|---|
| 2 | `/police-station-representation` | Emergency intent; currently weak clicks vs offering |
| 3 | `/guides/first-24-hours-after-arrest` | Already best non-brand CTR class |
| 4 | `/timescales` | Already converts clicks |
| 5 | Top PA by GSC clicks (data-pick after 28d) | Commercial |

Each: exact string unlock → 14d hold → next.

---

## Phase 3 — Shape the impression mix (slow, honest)

**Why last among organic levers:** You cannot ban US SERPs (Google/hreflang reality). You *can* make UK chambers identity unmistakable and stop feeding wrong templates.

1. Soft UK clarity in unlocked body/SERP (“London”, “England & Wales”, police station UK procedure) — woven, not bolted.
2. Optional low-cost: `Content-Language: en-GB` header (uncertain Google effect; cheap).
3. Keep schema lean (LegalService + Person + WebSite) — **no** FAQ/ratings for CTR.
4. Accept: 3mo US junk may recur seasonally; 28d mix already shifted to solicitor/white-collar — ignore-list handles both.

**Success:** S2 junk share down over a quarter; S1/S5 up. Impressions may fall — that can be a win.

---

## Phase 4 — Paid / distribution (only on proven converters)

**Why gated:** Morphsites/Barrister Group style wins were PPC on qualified pages — not organic junk farming.

- Only consider paid on URLs that already show call/WA in Vercel.
- Never buy `dui lawyer` / US attorney terms.
- Separate budget decision from organic plan.

---

## Explicit non-goals (lazy / failed routes)

| Reject | Reason |
|---|---|
| Sitewide meta rewrite | `b521e34` undid GSC learning; destroys attribution |
| FAQ/HowTo/ratings schema for traffic | SCHEMA-LOCK + research |
| Optimising to win solicitor SERPs as a fake firm | Entity mismatch; humans correctly skip |
| Judging success by raw CTR after a junk spike | Confounds (see Oct–Nov) |
| Invented page formulae / bolted CTAs | no-lazy + page-hero locks |
| hreflang to “block” the US without a US URL | Does not work |

---

## 30-day sequence (effective path)

| Days | Work |
|---|---|
| 1–2 | Phase 0 scoreboard + ignore-list |
| 1–7 | Phase 1A book funnel diagnosis |
| 3–7 | Phase 1B sticky/call baseline; unlock sticky if you choose |
| Day of unlock | Phase 2A homepage SERP ship |
| 7–14 | Ops 1C call-back; continue book fix |
| 14 | Readout: home SERP + book rate + call UV |
| 15–30 | Phase 2B internal-link / right-page for top situational queries; at most **one** further SERP unlock |

---

## Unlock checklist (you decide)

- [ ] Homepage title + description exact strings → ship 2A  
- [ ] Sticky Call restore / redesign → ship 1B experiment  
- [ ] Any further page meta → one URL, exact strings  
- [ ] Any new body copy on guides/PA → exact strings + research  
- [ ] Schema changes → named `@type` only (default: none)

---

## What “winning” looks like in 90 days

- S5 site contacts UV **up** vs Nov baseline  
- S6 book completion rate **out of single digits** relative to book clicks  
- S1 GSC clicks **up or stable** while S2 junk share **down**  
- Google visitors (S4) not required to skyrocket — quality over vanity shows  

If contacts rise and junk share falls while raw impressions drop: **the plan worked.**
