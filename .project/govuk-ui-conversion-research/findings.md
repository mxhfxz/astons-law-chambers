# Findings — Would a GOV.UK-style UI convert better for Astons?

**Updated**: 2026-11-14  
**Question**: Current Astons UI is good; would leaning into GOV.UK UI convert more?  
**Verdict**: Unlikely as a **visual** lean. Likely as a **behavioural** lean (clarity, a11y, one-job pages). Full GOV.UK skin is a conversion risk for this practice type.

---

## Research

### 1. What GOV.UK is optimised for

GOV.UK Design System exists so government services look consistent with GOV.UK and help citizens complete **mandatory / public tasks** (apply, check eligibility, pay, report). Government Design Principles: start with user needs, do less, design with data, make it simple, accessible for everyone.

It is **not** optimised for commercial sales funnels (call a barrister, WhatsApp, book a consult).

Sources:
- https://design-system.service.gov.uk/
- https://www.gov.uk/guidance/government-design-principles
- https://www.gov.uk/service-manual/design/making-your-service-look-like-govuk

### 2. Official guidance: private sites should not look like GOV.UK

GDS explicitly says if your service is **not** on GOV.UK you may reuse patterns/code, but you must **not**:

- identify as part of GOV.UK
- use crown / GOV.UK logotype
- use GDS Transport
- suggest you are an official UK government website
- use GOV.UK brand colours

Reason given: you might **confuse or mislead** people.

ASA / CAP copycat guidance goes further for sites that sit near official services: avoid designs that appear similar to gov.uk; avoid “official”, crown, “gov”, etc. (copycat certificate / official-service rulings). Astons is not a certificate reseller, but pages that sit next to Legal Aid / GOV.UK eligibility content raise the same **trust-confusion** risk if the skin is too close.

Sources:
- GOV.UK Service Manual (non-GOV.UK section)
- https://www.asa.org.uk/news/copycat-websites-update.html

### 3. What converts for UK legal / criminal defence

UK law-firm CRO literature (agency, not peer-reviewed) clusters on:

- Clear primary CTA (often **phone**)
- Mobile-first, low friction
- Trust: reviews, credentials, process clarity
- Navigation that gets people to the right service fast

Criminal-defence-specific guidance (US-heavy but job-to-be-done matches police-station / arrest traffic):

- Visitor is often scared, mobile, time-pressured
- Must grasp in ~5 seconds: what you do, how to reach you, that you are available
- Tap-to-call / sticky contact > bureaucratic form journeys
- Dark / serious / urgent surfaces often used intentionally (gravity), not GOV white/black chrome
- Single clear CTA beats competing CTAs (CXL cited in LexScale write-up: ~2.4×)

Barristers’ chambers homepage audit (Tela, top 50): banners (96%), news (90%), about (70%), testimonials (54%), expertise (46%). Only **12%** had a dedicated Contact Us homepage block — Astons’ phone/WhatsApp/cal.com intensity is already more conversion-forward than typical chambers sites.

Sources:
- https://strawberryforge.com/blog/legal/13-ways-to-improve-conversion-rate-optimisation-on-uk-law-firm-websites/
- https://tela.uk/knowledge/analysing-the-top-50-barristers-chambers-homepage-elements/
- https://lexscale.ai/insights/criminal-defense/criminal-defense-client-trust-website
- https://jurispage.com/criminal-defense-lawyer-marketing/law-firm-websites/

### 4. Fit against Astons’ current model

Astons already ships patterns that match **commercial defence conversion**, not GOV.UK skin:

| Astons today | GOV.UK default skin | Conversion implication |
|---|---|---|
| Dark Hero + FinalStrip | White page, black header bar | Astons signals private advocate / urgency; GOV signals state bureaucracy |
| Phone → WhatsApp → cal.com + hero form | Task forms / “Start now” green | Astons optimises for human contact; GOV for self-serve completion |
| Sticky / FAB conversion | No commercial sticky call bar | Sticky contact is a defence CRO staple |
| Entity brand + BSB link | Crown + GOV.UK wordmark | Brand must stay chambers, not “official channel” |
| Surgical dark banding | Flat document chrome | Current model already documented in ui-model |

Where Astons already overlaps GOV.UK **usefully** (keep/strengthen):

- Plain, factual content (project content rules)
- Accessibility expectations
- Legal Aid / eligibility signposting with GOV.UK as authoritative source (already noted in legal-aid-indicator plan)
- One-job sections, clear structure

### 5. Hypothesis split (skin vs behaviour)

| Hypothesis | Likely conversion effect | Confidence |
|---|---|---|
| Full GOV.UK visual lean (header, Transport-alike, blue links, sparse white, green primary) | **Neutral → negative** for call/WhatsApp conversion; risk of “is this government?”; weakens brand vs other chambers | Medium-high |
| Steal GOV.UK behaviours only (one thing per page, huge tap targets, error summaries, definition lists, plain English) | **Positive** on comprehension + a11y + form completion; may lift conversion without skin change | Medium |
| Hybrid: keep Astons brand surface; GOV-like patterns on Legal Aid / eligibility / timescales only | **Positive** on those informational pages; low brand risk | Medium |

No public A/B exists proving “GOV.UK look converts more for private barristers.” Absence of evidence + GDS warning against lookalike + defence CRO literature all point away from a full skin change.

---

## Technical / product decisions (recommendation)

| Decision | Rationale | Date |
|----------|-----------|------|
| Do **not** redesign Astons as GOV.UK skin | Wrong job-to-be-done; GDS discourages lookalikes; ASA copycat risk near official services; defence CRO wants urgency + human contact | 2026-11-14 |
| Do **borrow** GOV.UK interaction patterns where they reduce friction | Error summary, focus states, large hit areas, one-task flows — especially Legal Aid eligibility + forms | 2026-11-14 |
| Keep dark conversion surfaces for police-station / urgent paths | Matches criminal-defence conversion literature and current ui-model invariants | 2026-11-14 |
| If testing, A/B a **single** high-traffic informational page (e.g. Legal Aid), not sitewide skin | Isolates comprehension vs brand-confusion variables | 2026-11-14 |

---

## Key insights

1. “GOV.UK UI” is two ideas people conflate: **official visual identity** (don’t copy) vs **service design discipline** (do copy).
2. Trust from GOV.UK comes from the **gov.uk domain and crown**, not from white pages alone. A chambers site that looks governmental without being government can feel *less* trustworthy, not more.
3. Astons’ conversion problem (if any) is more likely **proof, clarity of next step, mobile friction, and anxiety resolution** than “not looking governmental enough.”
4. The highest-leverage GOV-inspired moves for Astons are behavioural: simpler task pages, stronger form/error UX, clearer eligibility paths that explicitly defer to GOV.UK as the official source — while the brand surface stays Astons.
5. Typical chambers sites are *weaker* on contact than Astons already is; chasing GOV.UK chrome would move away from a real competitive advantage (phone/WhatsApp-first).

---

## Suggested next step (if user wants to go further)

1. Define success metric: call / WhatsApp / booking / form submit rate on a named URL set.
2. Prototype **two** variants of one informational page only (Legal Aid or eligibility): current Astons surface vs “GOV-inspired layout” (no crown, no Transport, no GOV colours).
3. Run a short qualitative test (5–8 UK users in stress/urgency scenarios) + analytics comparison — do not sitewide-rebuild on a hunch.

---

## Addendum 2026-11-14 — “Shoot conversion through the roof” given live volume

**Live numbers (user):** ~80–120 visits / week · ~5–15 contacts / week.

| Scenario | Implied contact rate |
|---|---|
| Soft week (5 / 120) | ~4% |
| Mid (10 / 100) | ~10% |
| Strong week (15 / 80) | ~19% |

Legal benchmarks vary by source/year (~2.6% older Ruler legal PDF; ~3.4% widely cited; ~7.9% Ruler 2026 legal average). Astons’ **midpoint is already at or above “great.”** The UI is not the bottleneck for “more contacts.”

### Math that matters

| Lever | Contacts / week at mid traffic (100) |
|---|---|
| Keep ~10% CR, grow to 300 visits | **~30** |
| Lift CR 10% → 15% at 100 visits | **~15** |
| Lift CR 10% → 15% **and** grow to 300 visits | **~45** |

So “through the roof” = **more high-intent visits first**, then polish CR and contact→instruction. A GOV.UK skin does neither.

### Perfect change stack (priority order)

**P0 — Measurement (unlock everything else)**  
Use existing Vercel/GA events (`call_click`, `whatsapp_click`, `book_click`, `booking_completed`, home form funnel). Answer: which `funnel` / `entry_page` / `placement` produce contacts? Fix the worst landing pages, don’t redesign the whole site.

**P1 — Traffic quality (biggest contact lift)**  
- Ship the already-done Timescales SEO transfer (uncommitted) — mid-page CTAs on fees / police-station / timescales / direct-access / criminal-defence.  
- Double down on pages that match panic intent: police station, voluntary interview, drink-driving / totting-up, first 24 hours.  
- Local / Google presence for London criminal defence (off-site).  
- Avoid flooding the site with low-intent traffic that dilutes CR.

**P2 — CR polish (raise the floor of bad weeks)**  
- Mobile: Call + WhatsApp always one tap (sticky bar already; ensure WhatsApp is equal for “can’t speak” moments).  
- Keep **one primary action** per surface; don’t add a fourth channel.  
- Mid-page CTAs after decision content (the uncommitted stage grids are exactly this).  
- Form: reduce abandon on home hero (already tracked) — fix friction, not copy, unless user supplies text.  
- Speed on mobile for high-intent URLs.  
- Trust without portraits: BSB already; add review widget **only if** 20+ verified reviews (project rule).

**P3 — Contact → instruction (hidden conversion)**  
Ops, not UI: speed-to-reply on WhatsApp/phone, clear next step after form, calendar show-up. A 10-minute reply often beats any redesign.

**P4 — Do not do**  
- Sitewide GOV.UK visual lean.  
- Portrait / testimonial walls without verified review mass.  
- Competing CTA clutter.  
- Copy “improvements” without user-supplied exact strings.

### Honest ceiling

At ~100 visits/week, even a heroic 20% CR ≈ **20 contacts**. Sustained 30–50 contacts/week requires ~200–400 **qualified** visits at current conversion quality — or paid/organic growth into the same intent clusters that already convert.
