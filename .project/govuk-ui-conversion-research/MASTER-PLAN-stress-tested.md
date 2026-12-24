# Master plan — stress-tested against Vercel + proven research

**Audience:** Mahfuz  
**Site:** astonslaw.com (`alc-staging` / `prj_Fj4Y2t9b0CBflI0Bxo96vvBHZlC5`)  
**Written:** 2026-11-14  
**Purpose:** Answer four concrete questions with evidence, then a timeline that compounds toward ~50 contacts/week — without “SEO blog” vibes or unfalsifiable trains.

---

## Executive answers (then full evidence below)

| Your question | Short answer | Confidence |
|---|---|---|
| Can we connect cal.com to know which bookings complete vs don’t? | **Yes.** You already *attempt* this, but the listener is wired in the wrong place and uses a deprecated event. Fix client embed events (`bookingSuccessfulV2` + `bookerViewed`) **and** add a Cal.com **webhook** (`BOOKING_CREATED` / cancel) as source of truth. | High (code + Cal docs) |
| Is the home form not useful? | **Mostly unused, not broken.** Over ~90 days: 15 people started, 8 succeeded (~53% of starters). Relative to hundreds of home visits, start rate is ~few percent. Recent 28 days: almost dead (1 start). Keep as secondary path; do not centre the hero on it. | High (Vercel) |
| Is the red police-station banner doing much? | **No.** 90 days: **1** `police_banner_mobile` call, **0** desktop. Compare: hero Call **15** unique, header_mobile WhatsApp **6**, header_mobile Call **4**. Safe to de-emphasise or remove after a controlled test. | High (Vercel + NN/g banner blindness) |
| Why don’t pages entice contacts / what improves that? | Visitors face **too many parallel asks** (Call / WhatsApp / Book / Form / Banner / Sticky) while **prompts that look like ads are ignored**. Double down on channels that already fire; cut dead chrome; fix booking measurement; grow intent traffic. Arithmetic: ~50 contacts/week needs ~**500** intent visitors/week at ~10% CR, not more mid-page CTAs alone. | Medium–High |

---

## Part 1 — Vercel evidence (what actually works)

### 1.1 Traffic baseline

Site visitors/week recently ≈ **50–76** (Web Analytics). Home alone ≈ **20–49**/week lately (down from ~40–49 earlier in autumn).

This matters: **UI CRO on a 65-visitor site moves absolute contacts by ones, not tens.** Any honest plan to 50/week must include traffic after measurement is fixed.

### 1.2 What converts (90 days: ~15 Aug – 14 Nov 2026)

Primary CTA placements with signal (unique visitors):

| Placement | What fired | Unique visitors (approx) | Verdict |
|---|---|---:|---|
| `hero` Call | call_click | **15** | Strongest single Call surface |
| `header_mobile` WhatsApp | whatsapp_click | **6** | Strong mobile path |
| `header_mobile` Call | call_click | **4** | Strong mobile path |
| `hero_form` Book | book_click | **5** | Some book intent near hero |
| `hero` Book | book_click | **4** | Present |
| `route_aside` WhatsApp | whatsapp_click | **4** | Works on content pages |
| `sticky_bar` Call / WA / Book | mixed | **3 / 2 / 1** | Real but secondary |
| `header` (desktop) Call/Book | mixed | **1 / 1** | Weak vs mobile header |
| `police_banner_mobile` | call_click | **1** | Dead |
| `police_banner_desktop` | — | **0** | Dead |
| `booking_urgency` | — | **0** in this cut | No evidence of use |

Home page_path conversions in the shorter 28d window were dominated by **`header_mobile`**, not the hero form. That is an important correction to “the hero form is the conversion engine.”

### 1.3 Lead form — full funnel (90 days)

| Event | Unique visitors | Count |
|---|---:|---:|
| lead_form_start | 15 | 16 |
| lead_form_step | 15 | 68 |
| lead_form_captcha_show | 11 | 11 |
| lead_form_submit_click | 11 | 13 |
| lead_form_success | **8** | 8 |
| lead_form_abandon | 6 | 8 |
| lead_form_invalid | 2 | 2 |

**Interpretation (stress-tested):**

- **Once started, completion is decent** (8/15 ≈ 53%). The form is not a broken submit pipeline.  
- **Almost nobody starts it** relative to home traffic (sum of weekly home visitors across the same span is on the order of **hundreds**; 15 starts is a single-digit % start rate at best).  
- **Recent decay:** Oct–Nov weeks show 0–1 starts most weeks. The form is fading as a behaviour, not rising.  
- Therefore: “the form isn’t useful” is **correct as a primary growth lever**, incorrect as “delete immediately without replacement.” It is a **low-volume secondary channel** that works for a small subset.

### 1.4 Cal.com completion — critical instrumentation failure

| Event | All available history on this project |
|---|---|
| book_click | Dozens across months |
| booking_completed | **0 forever** (`count_events` Jan–Nov 2026) |

Code audit (`components/site/SiteBehaviour.tsx`):

1. `booking_completed` is only attached inside the homepage **inline facade** click handler (`cal-load-btn` → `cal.ns.callback('on', { action: 'bookingSuccessful', ... })`).  
2. Most Book buttons open a **modal** via `data-cal-link` / `onCalTrigger`. Those modals **never** attach the success listener.  
3. Cal.com docs now deprecate `bookingSuccessful` in favour of **`bookingSuccessfulV2`**.  
4. Cal.com docs also expose funnel events: `bookerViewed`, `bookerReady`, `linkFailed`, etc. You are not using them.  
5. Server-side **webhooks** (`BOOKING_CREATED`, `BOOKING_CANCELLED`, …) are the only way to know completions that happen on cal.com’s hosted page (href fallback) or after the tab closes oddly.

**Conclusion:** You cannot currently tell completed vs abandoned bookings from Vercel. Zero `booking_completed` is **not** proof that zero bookings happened. It is proof the telemetry is blind for the modal path (and possibly for the deprecated event name).

### 1.5 Police banner — dead chrome with a cost

- **90 days → 1 tracked call** from the red banner.  
- Banner consumes sticky header height (mobile `h-11` + nav `h-16` = 108px before content).  
- SiteBehaviour even documents it as “always visible — no scroll show/hide.”

This is not a “maybe.” Relative to hero Call and header_mobile, the banner is non-performing.

### 1.6 What this means for “pages don’t entice contacts”

Observed successful behaviours cluster around:

1. **Direct Call** from hero / mobile menu  
2. **WhatsApp** from mobile menu / aside  
3. Occasional **Book click** (completion unknown)  
4. Rare **form success**

Non-performing / unknown:

1. Red police banner  
2. Booking urgency box (no events in cut)  
3. Booking completion (instrumentation broken)  
4. Timescales final strip (exists; ignored — prior analysis)  
5. Adding more mid-page CTAs without intent traffic (arithmetic fail)

---

## Part 2 — Proven research (not SEO blogs)

Sources used below are academic or established research institutions with primary methods (experiments, eyetracking, large UX programmes). Agency “13 ways to CRO your solicitor site” posts are excluded.

### 2.1 Choice overload → fewer actions when options multiply

**Iyengar & Lepper (2000), *Journal of Personality and Social Psychology*, 79(6), 995–1006.**  
Field + lab experiments: shoppers more attracted to 24 jams than 6, but **purchase rate 3% vs 30%** for limited choice. Extra choice demotivates the final act.

**NN/g — choice overload / simplicity** (research reports & articles synthesising decision psychology + primary UX research): more options increase effort, fatigue, error, and abandonment; simplicity improves task completion.

**Application to Astons (hypothesis, not automatic proof):** On many pages the visitor can Call, WhatsApp, Book, use Form, tap Banner, use Sticky — often with similar visual weight. That is closer to “24 jams” than “6.” Your own data shows contacts concentrate in **two** paths (Call + WhatsApp on mobile chrome), not across all surfaces equally.

**Stress test:** Tinuiti published a B2B case where a *validated second* CTA helped (+17% leads) when it served a **different need**, not a duplicate ask. So the rule is not “never two CTAs” — it is “no unvalidated parallel asks of the same job.” Call vs WhatsApp can be justified as distinct abilities (can speak vs cannot). Call vs Book vs Form vs Banner is four ways to “contact us” and is where overload risk is highest.

### 2.2 Banner blindness → ad-like top bars get ignored

**Nielsen Norman Group eyetracking** (classic 2007 overview; replicated 2018 “Banner Blindness Revisited”): users avoid elements that look like ads or sit in ad placements (top of page, right rail). Legitimate content that *looks* promotional is skipped.

**Application:** The red full-width sticky “Available 24/7…” bar matches classic top-banner ad grammar (loud colour, top of viewport, promotional urgency). Vercel shows near-zero use. Theory and data agree.

**Stress test / alternative explanation:** Maybe people call the number from memory after seeing the banner without clicking (untracked). That is possible for a phone number shown in text — but the banner *is* a `tel:` link, so motivated callers should produce clicks. One click in 90 days makes “huge untracked lift” unlikely. Still: reconcile with real call logs if available.

### 2.3 Form field load → complexity raises abandonment

**Baymard Institute** (large-scale checkout UX research: moderated tests, eyetracking, quantitative surveys): field count drives perceived difficulty; e.g. 17% of shoppers report abandoning because checkout felt too long/complicated; benchmarks show sites carry more fields than needed.

**Application:** Your form is 4 fields + captcha (name, surname, phone, message). That is not enormous vs ecommerce checkout, and **completion among starters is fine**. Baymard does **not** say “delete the form.” It says complexity hurts *when people are in a form they already committed to*. Your problem is **commitment rate** (starts), not mid-form death. That points to **prompt / motivation / competing easier paths** (tap Call), not field surgery as Week 1.

### 2.4 Behaviour needs Motivation × Ability × Prompt together

**BJ Fogg Behavior Model (Stanford Behavior Design Lab):** Behaviour happens when Motivation, Ability, and Prompt converge. If any is missing, no action.

**Application mapping:**

| Element | Astons today | Evidence |
|---|---|---|
| Motivation | Often high for police/arrest; lower for “timescales curiosity” | Timescales traffic + ignored final strip |
| Ability | Call/WhatsApp = high ability on mobile; Form/Book = more steps | Mobile dominates conversion events |
| Prompt | Many prompts; loudest (red banner) ignored; effective ones are header_mobile + hero Call | Placement table |

Design implication: **raise Ability of the winning paths** (Call/WhatsApp always one tap, obvious hierarchy) and **stop spending Prompt budget on blind banners**.

### 2.5 What research does *not* justify

- GOV.UK skin as a conversion lever (already rejected; GDS itself warns private sites not to look like GOV.UK).  
- “More CTAs everywhere” as a default (contradicts Iyengar; contradicts your timescales final-strip ignore).  
- Treating SEO article benchmarks as causal for this site.

---

## Part 3 — Cal.com: how to track complete vs abandon (concrete)

### 3.1 What you want to know

```
book_click  →  booker opened  →  booking completed  →  (later) cancelled / no-show
                 └→ abandoned (closed modal / left)
```

Today you only reliably have the first box.

### 3.2 Client-side (embed) — fix in `SiteBehaviour`

Wire **once at init**, not only after homepage facade load:

1. On `Cal("init", "callback", …)` / when `window.Cal.ns.callback` exists, register:

   - `bookerViewed` → `booking_funnel_open` (Vercel + GA4)  
   - `bookerReady` → optional `booking_funnel_ready`  
   - `bookingSuccessfulV2` → `booking_completed` (replace deprecated `bookingSuccessful`)  
   - `linkFailed` → `booking_funnel_error`  
   - `bookingCancelled` → `booking_cancelled` (if exposed in your embed version)

2. Attach the same listeners for **modal** opens (namespace `callback`), so popup Books count.

3. Include journey attribution props you already use (`funnel`, `entry_page`, `placement` if you can thread which button opened the modal — store last `book_click` placement in sessionStorage).

Official reference: https://cal.com/help/embedding/embed-events

### 3.3 Server-side (source of truth) — Cal.com webhooks

Client events can miss: user opens cal.com in new tab via href fallback; ad blockers; embed quirks.

**Do this:**

1. In Cal.com: Settings → Developer → Webhooks  
2. Subscriber URL: e.g. `https://astonslaw.com/api/webhooks/cal` (Next.js route)  
3. Triggers at minimum: `BOOKING_CREATED`, `BOOKING_CANCELLED`, `BOOKING_RESCHEDULED`  
4. Verify signature with webhook secret  
5. Log to your store of choice **and/or** forward a server-side analytics event (Vercel does not accept server custom events the same way — options: store in DB/Sheet, or send to GA4 Measurement Protocol, or a simple ops Slack/email you already use)

Docs: https://cal.com/help/webhooks

### 3.4 Abandon definition (operational)

| Signal | Meaning |
|---|---|
| `book_click` without later `bookerViewed` | Clicked but embed never showed (script/block) |
| `bookerViewed` without `bookingSuccessfulV2` within session | **Abandoned booker** |
| `bookingSuccessfulV2` or webhook `BOOKING_CREATED` | **Completed booking** |
| Webhook cancel | Completed then cancelled |

Without webhooks, “abandon” is only approximate.

### 3.5 Stress test of this recommendation

| Risk | Mitigation |
|---|---|
| Embed event name differs by Cal version | Prefer `bookingSuccessfulV2`; keep fallback to `bookingSuccessful` |
| Privacy / PII in webhook payload | Strip attendee PII from logs; store uid + time + event type only in analytics |
| Double-count client + webhook | Dedupe on booking `uid` |
| Still zero after fix | Then you truly have abandon problem → simplify booker (column_view already on inline; unify modal to same) |

---

## Part 4 — Form verdict (detailed)

### 4.1 Claim: “form isn’t useful”

**Supported** if “useful” = meaningful share of contacts.  
**Not supported** if “useful” = broken / zero quality leads.

Math:

- 8 successes / ~90 days ≈ **0.6 form leads/week**  
- User’s stated contacts 5–15/week → form is **~4–12%** of contacts at best, often less recently  
- Call + WhatsApp dominate tracked intents

### 4.2 What not to do

- Do not rip out the form in the same week you fix Cal tracking (confounds).  
- Do not “improve” form copy without your exact new strings (project hard rule).  
- Do not invest in multi-step form UX when start rate is the bottleneck.

### 4.3 What to do (later phase)

After Cal tracking works and banner decision is made:

- Hero hierarchy: **Call (primary) + WhatsApp (secondary)**; form collapsed or demoted below fold / “Prefer to write?”  
- Measure: form starts should not crash Call/WA; if Call/WA rise and form stays flat, demotion worked.

---

## Part 5 — Police banner verdict + UI lean toward what works

### 5.1 Evidence summary

Banner ≈ **1/90 days**. Hero Call ≈ **15**. Header mobile WA+Call ≈ **10**. Sticky small but real.

### 5.2 Research alignment

NN/g banner blindness predicts this exact failure mode for loud top bars.

### 5.3 Recommended UI direction (lean to winners)

**Promote (already working):**

1. Mobile: Call + WhatsApp in header menu / sticky — keep and clarify hierarchy (Call primary, WhatsApp equal-ability secondary).  
2. Hero Call on conversion pages.  
3. `route_aside` WhatsApp on content pages.

**Demote / remove (proven weak or blind):**

1. Red police sticky banner — candidate for removal or replacement with quiet text link in nav.  
2. Competing Book + Form + Banner + Call all above the fold on home — reduce to one primary + one secondary.

**Unknown until Cal fixed:**

1. Book path quality (clicks exist; completions invisible).

### 5.4 How to change the banner without fooling yourself

**A/B or time-split (preferred):**

- Week N: banner on (baseline already known).  
- Week N+1: banner off.  
- Compare: total `call_click` unique visitors, `header_mobile` + `hero` + `sticky_bar`, and your real phone log if any.  
- **Pass:** total calls do not drop (or drop less than banner’s 1/90 contribution — i.e. flat). Header height gain is free.  
- **Fail:** total calls drop materially → restore banner (unexpected; document).

Do **not** replace the banner with another loud strip in the same slot (same blindness risk).

---

## Part 6 — Improving “entice contacts” without fake trains

### 6.1 Fogg lens — what to change

| Lever | Action | Why |
|---|---|---|
| Ability | One-tap Call/WhatsApp; fewer competing chrome elements; fix Book completion path | Mobile already converts; reduce friction |
| Prompt | Remove blind prompts; put prompt where attention already goes (hero Call, mobile header) | Banner blindness + your data |
| Motivation | Intent traffic + page match (police station, driving, voluntary interview) — not more CTAs on researcher pages | Timescales ignore final strip |

### 6.2 Arithmetic honesty toward 50/week

| Weekly visitors | At 10% contact rate | At 15% |
|---:|---:|---:|
| 65 (today) | ~7 | ~10 |
| 150 | 15 | 23 |
| 300 | 30 | 45 |
| 500 | 50 | 75 |

UI lean + measurement can raise effective CR and stop waste. **Hitting 50 requires roughly 5–8× qualified visits** unless your real contact definition is off-web heavy (GBP, returning clients). That must be reconciled in Week 0–1.

### 6.3 Rejected as primary programme (with reasons)

| Idea | Why rejected as mainline |
|---|---|
| Ship Timescales mid-CTAs as the growth plan | Final strip already exists and is ignored; traffic declining; expected +0.5 contacts/week |
| GOV.UK visual lean | Wrong job-to-be-done; GDS warns against lookalikes |
| More CTAs sitewide | Contradicts Iyengar + your ignore data |
| Form redesign first | Start rate is the issue, not completion plumbing |

Timescales transfer can still ship later as a **small** packaging/SEO hygiene task — not the spine of this plan.

---

## Part 7 — Stress-tested programme timeline

Assumptions: one meaningful ship per week; measure Fridays; no copy invention; you approve destructive UI (banner) and webhook secrets.

### Week 0 (this weekend / Day 1–2) — Instrument Cal + define “contact”

**Goals:** stop flying blind on bookings; calibrate the 5–15 number.

1. You define contact = {phone conversation | WhatsApp thread | cal booking | form lead | other}.  
2. Paste last 14 days real counts by channel if you have them.  
3. **Engineer:** wire `bookingSuccessfulV2` + `bookerViewed` globally for namespace `callback`; store last book placement; fire Vercel/GA4.  
4. **Engineer:** add `/api/webhooks/cal` + Cal webhook `BOOKING_CREATED` (+ cancel). Deduplicate on uid.  
5. Manual test: open modal Book → complete test booking → see `bookerViewed` + `booking_completed` + webhook row.  
6. Kill criterion: if still zero after known test booking → debug before any UI CRO.

**Expected impact on contacts:** 0 direct. **Steering value:** maximum.

### Week 1 — Remove or disable police banner (controlled)

**Goals:** reclaim header attention; test banner blindness hypothesis on this site.

1. Remove `#policeBanner` from sticky header (or feature-flag off).  
2. Ensure police urgency remains reachable via existing hero/sticky/menu Call (no copy invention).  
3. Watch 7 days: total call_click uniques, header_mobile, sticky, real phone log.  
4. Pass/fail per §5.4.

**Expected impact:** small absolute (banner was 1/90d) but **improves prompt clarity** and mobile viewport. Aligns UI with data.

**Stress test:** If real call volume mysteriously drops while tracked clicks stay flat, investigate untracked pathways before declaring victory.

### Week 2 — Homepage SERP title (one URL) + form demotion *(updated 2026-11-20)*

**Supersedes** the form-only Week 2 below. Full detail: [`week-2-plan.md`](week-2-plan.md).

1. **SERP:** human homepage title only (exact unlock required). One URL; no sitewide meta. Measure GSC `/` CTR + Vercel Google→home.  
2. **CRO:** Call/WA hierarchy; demote form — **no copy**. Measure Vercel contact proxies.  
3. Do not change other metas until `/` has 7–14d readout.

**Pass/Fail:** per `week-2-plan.md` (split A vs B). Revert only the failing ship.

**Legacy form-only goals (still the Ship B half):** Call primary, WhatsApp secondary; demote form without field copy; no new CTAs.

### Week 3 — Book path quality (now that telemetry works)

**Goals:** use the new funnel to decide if Book is worth chrome.

1. Report: book_click → bookerViewed → booking_completed rates.  
2. If open→complete is healthy: keep Book as tertiary.  
3. If open→complete is terrible: simplify modal config (consider column_view parity with inline; reduce month_view friction) — config only, no marketing copy.  
4. If Book rarely opens: demote Book in header to reduce choice overload.

### Week 4 — Content-page chrome lean

**Goals:** apply the same hierarchy off-home.

1. On high-traffic non-home pages, ensure aside/sticky emphasise Call+WhatsApp (already partly true).  
2. Avoid adding mid-CTA grids for their own sake.  
3. Optional: ship **only** the internal links portion of the Timescales transfer (bridges to police/fees/contact) **without** celebrating mid-CTAs as the strategy — or ship full transfer as hygiene if preview is clean.

### Weeks 5–8 — Traffic into pages that already convert

**Goals:** raise the ceiling toward 50.

Only after Weeks 0–3, invest in:

1. Intent landers that match Call motivation: police-station, voluntary interview, first-24-hours, drink-driving cluster.  
2. Measure contact rate **per landing page** with fixed telemetry.  
3. Paid/local only on URLs with proven Call/WA conversion — never on pure researcher URLs until they show secondary conversion.

**Arithmetic gate:** do not claim “50 soon” until weekly visitors on converting templates are trending toward 300+.

### Weeks 9–12 — Compound + prune

1. Kill any experiment that failed its criterion.  
2. Keep a written scoreboard: visitors, call uniques, WA uniques, book completes (webhook), form successes, real contacts.  
3. Revisit form: keep, demote further, or remove based on 8-week share of real contacts.

---

## Part 8 — Ideal sequence (if you want one “north star” order)

```
Fix Cal complete/abandon telemetry
        ↓
Define real contact vs Vercel gap
        ↓
Remove dead police banner (test)
        ↓
Hero = Call + WhatsApp first; form demoted
        ↓
Decide Book’s fate from real complete rate
        ↓
Grow intent traffic into those templates
        ↓
Only then expect contacts to scale toward 50
```

This is a **causal chain**. Mid-page CTAs and GOV.UK skin are not on it.

---

## Part 9 — Risks, ethics, project constraints

- **Copy read-only:** hierarchy/visibility changes only unless you supply exact new text.  
- **Operational claims:** anything about 24/7 must stay as existing approved strings or be removed with your OK (🚩).  
- **Banner removal:** confirm with you before production (this plan recommends it as Week 1).  
- **Webhooks:** secret in env; no PII in Vercel event props.  
- **Small-n honesty:** weekly decisions with <20 events are noisy; prefer 14-day windows for Pass/Fail when sparse.

---

## Part 10 — Decision checklist for you

Reply with approvals:

1. **Cal:** Proceed with embed `bookingSuccessfulV2` + `bookerViewed` + webhook endpoint? (Y/N)  
2. **Banner:** Authorise a production week with police banner removed? (Y/N)  
3. **Form:** Authorise demotion (not deletion) on home hero after banner week? (Y/N)  
4. **Contact definition:** What counts, and last 14 days rough counts by channel?

---

## Appendix A — Key code locations

| Topic | File |
|---|---|
| booking_completed only on inline facade | `components/site/SiteBehaviour.tsx` ~283–316 |
| Modal Book open | same file `onCalTrigger` ~193–210 |
| Cal init script | `app/layout.tsx` ~371–407 |
| Police banner markup | `content/chrome/header.html` ~1–34 |
| Lead form tracking | `components/sections/HomeHero.tsx` |
| Contact constants | `lib/contact.ts` |

## Appendix B — Research citations

1. Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating. *JPSP*, 79(6), 995–1006.  
2. Nielsen Norman Group — Banner Blindness eyetracking (2007 overview; 2018 revisit).  
3. Nielsen Norman Group — Simplicity / choice overload articles & decision-making research.  
4. Baymard Institute — Checkout form-field research & abandonment surveys.  
5. Fogg, B. J. — Fogg Behavior Model (Stanford Behavior Design Lab).  
6. Cal.com — Embed Events (`bookingSuccessfulV2`, `bookerViewed`); Webhooks (`BOOKING_CREATED`).

## Appendix C — Explicitly superseded earlier suggestions

The prior “Week 1 = ship Timescales SEO transfer as the main impact move” is **superseded** by this document. That ship may still be hygiene later; it is not the spine.
