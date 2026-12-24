# Week 1 plan — thorough, stress-tested

**Goal frame:** incremental weekly ships toward ~50 contacts/week.  
**This week’s job:** pick **one** falsifiable move, ship or measure it, know if it worked.  
**Date:** 2026-11-14  
**Data:** Vercel Web Analytics on `alc-staging` / astonslaw.com

---

## 0. Baseline numbers (evidence, not vibes)

### Site traffic (visitors / week)

| Week | Visitors | Pageviews |
|---|---:|---:|
| 12 Oct | 76 | 116 |
| 19 Oct | 65 | 133 |
| 26 Oct | 51 | 93 |
| 2 Nov | 67 | 117 |
| 9 Nov | 67 | 170 |

Site ≈ **50–76 visitors/week**. User’s 80–120 may include non-web contacts — **unreconciled**.

### Tracked primary CTAs (28d: 17 Oct–14 Nov)

| Event | Unique visitors | Count |
|---|---:|---:|
| call_click | 6 | 7 |
| whatsapp_click | 6 | 6 |
| book_click | 5 | 5 |
| booking_completed | **0** | **0** |
| lead_form_success | 1 | 1 |

≈ **~4–5 tracked web contact-intents / week**. That is **below** the stated 5–15 contacts/week → either contacts are mostly off-site, or tracking undercounts, or “contact” ≠ CTA click.

### `/timescales` durability (not a peak asset)

| Week | Timescales visitors |
|---|---:|
| 14 Sep | 32 |
| 21 Sep | 25 |
| 28 Sep | 16 |
| 5–12 Oct | 19–26 |
| 26 Oct | **8** |
| 2 Nov | **8** |
| 9 Nov | **13** |

Traffic is **down ~60% from mid-September peak**. The “52 visitors in 28d” figure averages a soft landing, not a growth rocket.

### Device / source (28d)

- Site: desktop 158 visitors / mobile 93  
- Timescales: **mobile 31 / desktop 20** (mobile-heavy)  
- Timescales referrers: google 21, blank 19, bing 6  

### Where clicks actually fire (28d, n≈18 — **noisy**)

Top placements by count: `header_mobile`, `route_aside`.  
Home page_path clicks are mostly **header_mobile**, not hero.  
Sticky bar: 1 whatsapp in the window.

**Statistical caveat:** with ~18 events, ranking placements is weak evidence. Do not overfit.

---

## 1. Stress-test of the original Week-1 hypothesis

### Hypothesis A (what we said earlier)

> “Timescales is the #2 page and barely converts → ship mid-page Call/WhatsApp + cross-links → material contact lift.”

### Evidence that **supports** A

- Timescales is still #2 by visitors over 28d (52).  
- Only **1** conversion attributed to `page_path=/timescales` in a **broader** window (1 Sep–14 Nov), and that was `sticky_bar` WhatsApp — **not** the page CTAs.  
- Uncommitted work already adds mid CTAs + links to fees / police-station / contact.  
- Fees already shows some conversion (2 CTA visitors on `/fees` in 28d on only ~14 page visitors) → mid-funnel commercial pages can convert.

### Evidence that **falsifies or weakens** A

1. **Production timescales already has a full final strip** with Call + WhatsApp + Book (`timescales_final_strip`). Live HTML confirms this. So “no CTAs” is **false**.  
2. In 1 Sep–14 Nov, **zero** events from `timescales_final_strip`. Bottom CTAs exist and are ignored.  
3. Mid-page CTAs are therefore a **different** claim (“people don’t scroll / decide mid-page”), and we have **no scroll-depth data** to support it.  
4. Timescales traffic is **declining**, so absolute upside shrinks even if CR improves.  
5. Optimistic math: ~10–15 timescales visitors/week now × lift from ~2%→5% ≈ **+0.3 to +0.5 contacts/week**. Irrelevant vs a 50 target.  
6. Competing intent hypothesis fits the data better: Google “how long does a criminal case take” researchers ≠ buyers. Final-strip ignore rate is consistent with that.

### Verdict on A

| Claim | Status |
|---|---|
| Timescales lacks CTAs | **Falsified** |
| Timescales is a high-volume growth page right now | **Weak** (declining) |
| Mid-page CTAs will “shoot contacts through the roof” | **Unsupported** |
| Mid-page CTAs + internal links are a cheap, falsifiable experiment | **Supported** |
| This alone moves toward 50/week | **Falsified by arithmetic** |

**Do not sell Week 1 as the path to 50.** Sell it as a **learning ship** with clear kill criteria — *if* we ship it at all.

---

## 2. Competing Week-1 options (scored)

| Option | Evidence | Expected contact impact (1–2 wks) | Cost / risk | Verdict |
|---|---|---|---|---|
| **B. Measurement reconciliation** — define “contact”; compare phone/WhatsApp/cal/form vs Vercel | Gap: ~4–5 tracked/week vs 5–15 claimed | 0 direct; **high steering value** | Low; needs your input | **Must do this week** (parallel, not instead of a ship) |
| **C. Ship Timescales transfer as experiment** | Ready code; multi-page mid CTAs; internal links; Appeals meta cleanup | Likely **+0–2**/week if anything | Medium (QA 5 URLs); copy/FAQ schema sync already in diff | **Ship only as experiment** |
| **D. Investigate `booking_completed` = 0** | 5 book clicks, 0 completes (28d) | Unknown: could be tracking bug (reporting) or abandon leak | Low–medium debug | **Strong Week-1 parallel** (1–2h) |
| **E. Sticky-bar redesign** | Only 1 sticky event; but sticky already has Call/Book/WA; timescales conversion was sticky once | Speculative | UI risk; weak n | **Defer** — data too thin |
| **F. Police-station SEO push** | Only ~1–6 visitors/week; almost no mobile | Can’t manufacture rankings in 7 days | High effort | **Defer** — Week 3+; links *from* timescales are the only same-week lever |
| **G. Home hero/form polish** | Home converts mainly via `header_mobile`, not hero; form ≈1 success/28d | Unclear | Copy locked without your text | **Defer** until we know form visibility/abandon |

### Recommended Week-1 shape

**Not** “bet the farm on timescales CTAs.”  
**Yes** to a three-part week:

1. **Measurement gate** (B) — required  
2. **Booking completion check** (D) — required, short  
3. **One UI ship** (C) — optional but ready; treat as A/B-of-one with kill criteria  

If you only want **one** code change this week: still do B+D (ops/debug), then C.

---

## 3. What the uncommitted ship actually changes

| File | Change | Risk note |
|---|---|---|
| `content/sections/timescales.html` | Mid links → police/fees/contact + Call/WhatsApp after stage tables | Final strip already exists; this adds mid-page |
| `content/sections/fees.html` | Stage `<dl>` restating existing fee claims + mid CTAs | Copy = restructure of existing claims (per context note) |
| `content/sections/police-station.html` | Stage `<dl>` + mid Call (mobile) / number (desktop) / WhatsApp | Same |
| `content/sections/direct-access.html` | Steps → `<dl>` + mid CTAs; drops “appeals” from how-long line | Appeals withdrawal alignment |
| `lib/render-practice-area.ts` | Criminal-defence Mag/Crown table + mid CTAs | Copy from timescales; no Appeals |
| `app/timescales/page.tsx` | Meta description drops “Appeals” | SEO string change — intentional |
| `app/police-station-representation/page.tsx` | FAQ JSON-LD synced to on-page FAQ wording | Must match visible FAQ exactly (comment asserts this) |
| `app/preview-styles.css` | Small supporting CSS | Verify no layout regression |
| `.project/ui-model/Hero.md` | Doc drift | **Do not need** in the conversion commit |

**Out of commit for Week 1 product ship:** research markdown under `.project/govuk-ui-conversion-research/` (docs only).

**Copy rule:** no invented fee/duration claims; FAQ schema must match on-page strings. Preview checklist must include a character check on police FAQ vs JSON-LD.

---

## 4. Falsifiable success / kill criteria for ship C

### Pre-ship baseline (record before push)

From Vercel, last 14 days:

- Unique visitors: site, `/timescales`, `/fees`, `/police-station-representation`  
- Primary CTA unique visitors (call+wa+book)  
- Counts for placements: `timescales_final_strip`, `timescales_mid_cta` (will be 0 until ship), `fees_stage_cta`, `police_station_stage_cta`, `direct_access_stage_cta`, `criminal_defence_stage_cta`  
- Journeys: any `call_click` with `entry_page=timescales` or funnel=timescales  

### After 7 days live, declare:

| Result | Meaning | Next week |
|---|---|---|
| **Pass** — ≥2 events from new `*_stage_cta` / `timescales_mid_cta` placements, or ≥1 timescales→fees/police/contact journey that then converts | Mid-page / bridges do something | Keep; Week 2 = traffic into pages that now convert |
| **Soft fail** — mid CTAs ≈0, but timescales→fees/police pageviews rise | Links help SEO journeys; on-page CTA intent still cold | Keep links; **do not** add more CTAs to timescales; Week 2 = intent-page SEO |
| **Hard fail** — no mid CTA events, no secondary-page lift from timescales | Researchers don’t convert here | Stop timescales CRO; Week 2 = measurement of real contact sources + police-station / driving SEO |

**Do not** interpret a noisy +1 click as proof. With ~10–15 timescales visitors/week, expect sparse events; use 14 days if 7 is empty.

---

## 5. Week 1 execution plan (checkboxes)

### Phase 0 — Measurement gate (Day 1, before or with code)

- [ ] 0.1 You define what counts as a “contact” (phone answered? WhatsApp thread? cal booked? form?).  
- [ ] 0.2 Last 7 days: count real contacts by channel (even a rough tally).  
- [ ] 0.3 Diff vs Vercel primary CTAs for same window.  
- [ ] 0.4 Write the gap into this folder (`week-1-baseline.md`) so Week 2 isn’t guessing.

**Why first:** without this, “50 contacts” is an uncalibrated target and weekly CRO is steering blind.

### Phase 1 — Booking completion check (Day 1, ~1–2h)

- [ ] 1.1 Confirm whether `booking_completed` is wired in production (`SiteBehaviour` / cal.com embed listener).  
- [ ] 1.2 If wired: manually complete a test booking on production → expect event.  
- [ ] 1.3 If event missing → **fix tracking this week** (reporting bug).  
- [ ] 1.4 If event fires on test but historical = 0 → real abandon problem → Week 2 candidate (cal friction), not Week 1 UI.

**Why:** 5 book clicks / 0 completes is a sharper anomaly than timescales CR, and it’s binary (bug vs abandon).

### Phase 2 — Preview the transfer (Day 1–2)

- [ ] 2.1 `npm run dev` — check only these URLs:  
  - `/timescales` — mid links + mid CTAs **and** existing final strip still present  
  - `/fees` — stage grid + mid CTAs; aside/final strip intact  
  - `/police-station-representation` — stage grid + mid CTAs; FAQ text ↔ JSON-LD identical  
  - `/direct-access` — instruction `<dl>` + mid CTAs; no invented copy  
  - `/practice-areas/criminal-defence` — Mag/Crown table + mid CTAs; no Appeals rows  
- [ ] 2.2 Mobile 390 width: mid CTAs usable; police Call `md:hidden` / desktop number visible.  
- [ ] 2.3 Grep-diff visible strings vs `HEAD` — only allowed deltas: Appeals removals, FAQ sync strings that match on-page, stage labels that restate existing sentences.  
- [ ] 2.4 Exclude `.project/ui-model/Hero.md` and research notes from the product commit unless you want docs in the same commit.

### Phase 3 — Ship (Day 2, only if 2.x green)

- [ ] 3.1 Commit product files only (your go-ahead).  
- [ ] 3.2 Push `main`.  
- [ ] 3.3 Manual IndexNow for the 5 URLs (`workflow_dispatch` — auto IndexNow on push was disabled).  
- [ ] 3.4 Confirm production HTML shows `timescales_mid_cta` / stage placements.

### Phase 4 — Instrument watch (Day 2–7)

- [ ] 4.1 Friday check: new placement events; timescales visitors; secondary pageviews from referrer astonslaw.com path if visible (else compare absolute fees/police visitors vs baseline).  
- [ ] 4.2 Apply Pass / Soft fail / Hard fail from §4.  
- [ ] 4.3 Lock Week 2 topic from that verdict (don’t pre-commit to sticky-bar).

---

## 6. What Week 1 will **not** do (explicit)

- Will not get you from 5–15 → 50. Arithmetic forbids it at ~65 visitors/week.  
- Will not prove GOV.UK UI.  
- Will not rewrite copy.  
- Will not redesign sticky/header without better evidence.  
- Will not treat “#2 page” as “biggest conversion opportunity” after stress-test — **intent + declining traffic** dominate.

---

## 7. Path-to-50 reminder (so Week 1 stays honest)

| Contacts/week target | At ~10% web CR need ~visitors/week |
|---:|---:|
| 15 | ~150 |
| 30 | ~300 |
| 50 | ~500 |

Current site ≈ **65**. After Week 1, the program must shift hard into **qualified traffic** (and contact-definition clarity). CRO ships raise the floor; traffic grows the ceiling.

---

## 8. Decision ask (for you)

Reply with one:

1. **Full Week 1** — Phases 0 + 1 + 2 + 3 (recommended)  
2. **Measure-only Week 1** — Phases 0 + 1; hold the transfer  
3. **Ship-only** — Phase 2 + 3; you’ll supply contact definition later  

Also: paste last-7-day real contact counts by channel if you have them — that single input is worth more than another UI hypothesis.
