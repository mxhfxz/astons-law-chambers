# Week 1 — Police banner off + Sunday CRO ships

**Status:** Live on production. Measure through the week; review before next Monday.  
**Ghulam / About depth:** deferred to **next weekend** (not in this measure window).

---

## Timeline (UK)

| When | What | Commit |
|---|---|---|
| Sat 14 Nov ~23:38 | **Week 1 ship:** `#policeBanner` removed | `a7ddd46` |
| Sun 15 Nov ~00:43–01:18 | **Confounders** (same measure week): hero copy, mobile header WA, Book FAB, Lucide/Simple Icons polish, formal CRO lead rewrite | `6b370c2` → `53d1918` → `b8c53d2` |

Banner-only isolation is **not** clean after Sunday. Score the week as **banner-off + leaner home chrome**, then use the comparison table below to separate signals.

---

## What changed (so you don’t re-diff)

### A. Banner off (`a7ddd46`) — the Week 1 hypothesis

- Removed `#policeBanner` from `content/chrome/header.html`
- Re-pinned `#mobileMenu` inset, `.pa-aside` sticky top, `.la-elig-screen` min-height for navbar-only chrome
- Restore path if Fail: revert/restore banner from git **before** `a7ddd46`

### B. Sunday home CRO (`6b370c2` … `b8c53d2`) — compare separately

- Mobile header: borderless WhatsApp icon left of burger (`header_wa_icon`)
- Homepage FABs: Book (calendar-plus) + Call; WA removed from home FAB stack
- Sticky / desktop FAB book icon → calendar-plus; Lucide phone + Simple Icons WhatsApp in sprite
- Hero lead (exact live copy in `lib/home-hero.ts`):
  - Geography: “Operating across London, Birmingham, Manchester and other UK cities.”
  - Leadership / scope: “Led by Ghulam Humayun…” + full-range criminal proceedings including violent offences, fraud, drug charges, youth crime
  - Urgency line unchanged: emergency police station support / Call us 24/7
- **SEO surface unchanged:** title, meta description, sitemap, no IndexNow

---

## Compare against (baselines)

Use **unique visitors** for events (not raw click totals). Contact definition = `.project/govuk-ui-conversion-research/week-0-baseline.md`.

### Window A — Week 1 primary (banner + Sunday chrome together)

| | Dates |
|---|---|
| **Treatment** | Mon 17 Nov → Sun 23 Nov (read Fri 21 Nov and/or Mon 24 Nov) |
| **Baseline** | Prior **7 days** and **14 days** ending Sat 14 Nov (banner still on; pre-Sunday CRO) |

**Proxies:** `call_click`, `whatsapp_click`, `booking_completed`, `lead_form_success` uniques (site-wide).

| Verdict | Rule | Next |
|---|---|---|
| **Pass** | Flat or up vs prior 7–14d | Keep banner off; Week 2 = form demotion when free |
| **Fail** | Material drop (esp. Call) | Restore banner from pre-`a7ddd46`; do not blame Sunday alone without placement split |

### Window B — Placement split (separate Sunday effects from banner)

Pull the **same treatment week** broken by `data-track-location` / placement:

| Placement / path | Why compare | Expectation if Sunday ships helped |
|---|---|---|
| `header_wa_icon` | New mobile WA path | New or rising `whatsapp_click` here |
| `header_mobile` Call / Book | Header without red banner | Flat or up Call; Book opens if used |
| `hero` / `hero_book_fab` / `hero_call_fab` | Home FAB + CTA row | Book FAB may steal some WA home-FAB clicks; Call should hold |
| `sticky_bar` / `desktop_fab` | Chrome icons only | Mostly flat volume; watch mis-taps |
| `page_path=/` vs rest | Hero copy change is home-only | Home contact rate flat/up; non-home shouldn’t collapse from banner-off |

**Baseline for Window B:** last 7–14 days **before** `6b370c2` (Sun 15 ~00:43), still broken by placement where history exists. New placements (`header_wa_icon`, `hero_book_fab`) have **no pre-baseline** — report absolute counts + % of home converters only.

### Window C — What you can provide (off Vercel)

Paste into the Friday / next-Monday check if you have it:

1. **Real phone log** (answered / missed) for treatment week vs prior week — catches untracked dials.
2. **WhatsApp inbound threads** started that week (if visible in Business / phone).
3. **Cal show-ups / completed bookings** from Cal dashboard (cross-check `booking_completed`).
4. Any note that a contact came from **GBP / saved number / referral** (out of site score, but stops false Fail).

Agent check on review day should: pull Vercel event uniques for Windows A+B, then overlay whatever you paste from C.

---

## Explicit non-goals this week

- No Ghulam / About depth until **next weekend**
- No further CRO ships until Window A is read (avoids more confounders)
- No IndexNow / title / meta / sitemap churn
- Do **not** treat timescales mid-CTAs as Week 1 (superseded by master plan)

---

## Review checklist (Fri 21 Nov and/or Mon 24 Nov)

- [ ] Site contact proxies: treatment week vs prior 7d and 14d (Window A)
- [ ] Placement table for header / hero / sticky (Window B)
- [ ] Overlay Mahfuz phone / WA / Cal notes (Window C)
- [ ] Pass/Fail banner decision written here
- [ ] If Pass → queue Week 2 form demotion (when free, not mid-week if preferred)
- [ ] Next weekend → Ghulam / About section depth
