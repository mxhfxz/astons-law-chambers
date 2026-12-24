# Week 2 plan — SERP home title + form demotion (parallel, measured separately)

**Date locked:** 2026-11-20  
**Cadence exception:** User chose **C** — both ships this week. Measurement stays split (GSC for SERP, Vercel for on-site).  
**Supersedes:** MASTER-PLAN Week 2 “form demotion only”; weekly-plan.md Week 2 sticky/header row.

---

## Crawl / Indexing — one page at a time

**Yes, it works.** Google does not restart a whole-site crawl when a title changes. Each URL’s snippet updates when that URL is next crawled (or nudged).

| Do | Don’t |
|---|---|
| Change **one** URL’s title/description per ship | Blast all 37 routes in one commit again (`b521e34` pattern) |
| Optional: IndexNow **that URL only** after deploy | Sitewide IndexNow / sitemap churn for a title test |
| Hold 7–14 days GSC on that URL before next meta | Stack three title experiments in one week |

Batching every meta at once does **not** force a full recrawl either — it only confounds CTR attribution. One-at-a-time is for **measurement**, not crawl safety.

---

## Ship A — Homepage SERP title (human, one URL)

### Candidate (user-proposed; not shipped until exact unlock)

| | String |
|---|---|
| **Shipped title** | `Astons Law Chambers \| Criminal Defence Experts` |
| **Shipped description** | `Free consultation and emergency police station support. Astons Law Chambers offer support for violence, drug offences, fraud and other serious crimes. Call 07922 247 999 for immediate support.` |
| **File** | [`app/page.tsx`](../../app/page.tsx) |
| **Status** | Unlocked + shipped 2026-11-21 (phone filled from `lib/contact.ts`) |

### Evidence of perceived impact (honest)

**Astons GSC (recorded 2026-05-23, `.project/seo-ctr-fix-1/findings.md` in git `5a61128`):**

- Site CTR ~**0.3%** @ avg position **18.1** (page 2).
- Top **impression** queries were **solicitor/lawyer** language, not barrister: e.g. `criminal defence solicitor` 557 impr / 1 click (**0.18%** CTR).
- Brand navigational was already fine: `astons law` **48%** CTR.
- May-24 fix (`1c3b614`) stripped “barrister” / “direct access” as primary meta signals — **GSC: zero search intent for those terms**.
- June-21 agent rewrite (`b521e34`) put the current keyword stack back “to fix CTR leakage” — undoing that finding.

**What that implies for this swap:**

| Claim | Support |
|---|---|
| Dropping “Direct Access Criminal Barrister London” should read more like how people search (“criminal defence…”) | **Strong (own GSC + consumer search behaviour)** — defendants search solicitor/lawyer/defence language; “Direct Access” is BSB jargon |
| Expect a large traffic jump from title alone | **Weak** — own GSC already said titles don’t fix page-2 position; rankings≠clicks this week (~460 more rankings, ~3 more Google visitors) |
| Brand-first `Astons Law Chambers \| …` | **Keep** for branded SERPs (already high CTR); external panels say brand-first can soft-hurt commercial CTR 6–11%, but brand is your trust anchor on YMYL |
| Industry “human title → +CTR” studies | **Directional only** (agency panels ~+1–3pp CTR or ~6–37% relative in blog tests; SearchPilot: title tests high-risk / either direction). **No A/B for this exact string pair** |
| “…Experts” as the second half | **Weak / conflict** — no evidence “Experts” lifts CTR; project content rules ban marketing / self-qualifying; every firm claims expertise. Prefer a variant without it if unlocking |

**Safer variants in the same direction** (still need exact user unlock before ship):

- `Astons Law Chambers | Criminal Defence`
- `Astons Law Chambers | Criminal Defence London`

Same evidence case as the candidate; less marketing fluff.

**What will not move from this ship:** average position, solicitor-query pollution in the impression pool, cal.com bookings, or multi-person lead volume.

### Measure Ship A (GSC + Vercel)

**GSC — page `/` only, compare 14d before vs 14d after snippet update visible:**

- Impressions, clicks, **CTR**, average position (hold position roughly flat or note if it moved)
- Query mix: share of brand vs `criminal defence…` vs `…solicitor` / `…barrister`

**Vercel — GB, same windows:**

- Visitors with `referrerHostname` google / google.co.uk landing on `/`
- Not total site visitors (confounded by CRO)

**Pass (soft):** CTR up at similar position, and/or Google→home visitors up without impression collapse.  
**Fail:** CTR flat/down at same or better position for 14d after Google shows the new title → revert or try next unlock string.  
**Ignore early noise:** first 3–5 days while Google still shows the old title.

---

## Ship B — Home form demotion (no copy change)

From MASTER-PLAN Week 2 (still valid):

1. Visual hierarchy on home: Call primary, WhatsApp secondary (existing labels).
2. Demote lead form (behind control / lower in column) — **no field copy changes**.
3. No new CTAs.

**Measure (Vercel only):**

- `call_click` + `whatsapp_click` uniques on `/` and hero/header placements
- `lead_form_start` / `lead_form_success` uniques (expect flat or down; success already = 1 person noise)
- Total contact proxies site-wide (must not collapse)

**Pass:** Call+WA home converters up without total contact collapse.  
**Fail:** total contacts fall → revert form demotion only (leave title alone).

---

## Order this week

1. Unlock + ship **homepage title only** (exact string from Mahfuz). IndexNow `/` only if desired.
2. Ship **form demotion** (UI only).
3. Do **not** change any other page meta until `/` has ≥7–14d GSC readout.
4. Friday check: GSC `/` CTR table + Vercel Google→home + contact proxies.

---

## Explicit non-goals

- No sitewide meta rewrite
- No agent-invented titles (“high-intent”, keyword pipes, stuffing “barrister”)
- No IndexNow of the full sitemap for this test
- Ghulam/About depth still deferred unless separately unlocked
- Timescales mid-CTAs still not the spine

---

## Unlock gate (SERP)

Copy / SERP hard rule: ship **only** after Mahfuz states the exact title string in chat. Until then, candidate above is research only.
