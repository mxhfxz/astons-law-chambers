# What will work — stress-tested (UK conversions)

**Date:** 2026-11-21  
**Standard:** Only items that survive evidence from *your* GSC, *your* Vercel contacts, UK Direct Access demand mechanics, and Google’s own limits.  
**Not in this list:** hreflang, police-page content deepen, mass titles, “grow guide CTR” as a pipeline, locale tags to kill US-spelling junk.

---

## Honest ceiling first

| Fact | Source | Consequence |
|------|--------|-------------|
| ~50–76 site visitors/week | Vercel (~Nov 2026) | UI tweaks move contacts by **ones**, not tens |
| ~10% contact rate on intent traffic → need ~500 intent visits/week for ~50 contacts | Arithmetic in `MASTER-PLAN-stress-tested.md` | Organic SERP hygiene cannot get you there alone |
| Brand queries CTR **8–17%**; junk page-1 CTR **~0%** | GSC 3mo | People who already know Astons click. Strangers on wrong SERPs don’t |
| Contacts that fire: **hero Call**, **header mobile Call/WA** | Vercel 90d | After the click, those channels work. More mid-page CTAs don’t |
| Named non-brand clicks = solicitor/lawyer/firm + London | GSC Queries | Organic “be the solicitor result” is a **profession mismatch**, not a title problem |

**Therefore “will work” = grow people who already intend Astons / Direct Access counsel, and convert them on the CTAs that already fire — not invent ranking tricks.**

---

## Tier A — High confidence (do these)

### A1. Grow **brand** demand (highest click→contact leverage you have)

**Evidence:** `astons law` 14 clicks / 84 impr / **16.7% CTR** / pos ~1.8. `ghulam humayun` 3/35 / 8.6%. Brand exclusive CTR ~2% vs non-brand ~0.03% in findings. Your Vercel contacts cluster on people who already chose the site.

**What to do (off-site, not a site refresh):**

| Action | Why it survives stress |
|--------|------------------------|
| Complete / maintain **Google Business Profile** (UK categories, phone `07922 247 999`, website, hours if honest) | GBP calls/directions often **bypass** organic GSC; prior plan noted off-site contacts may explain 5–15/week vs thin organic |
| Same NAP everywhere (site footer, GBP, directories) | Google + humans; zero recrawl trauma |
| List on channels where searchers already want a **barrister**: [Bar Council Direct Access Portal](https://www.barcouncil.org.uk/bar-council-services-for-the-public/direct-access-portal.html), MyBarrister (if commercially OK) | Demand is pre-qualified for Direct Access; not fighting solicitor SERPs |
| Solicitor **referral** relationships (advocacy instructions) | How UK criminal counsel historically gets work; Search cannot replace this |

**Kill criterion:** Brand query impr+clicks (GSC) and GBP call metrics flat for 90d after profiles are complete → brand surface wasn’t the bottleneck; look at referrals/paid.

**Will not:** Fix `dui lawyer` impressions. That’s fine.

---

### A2. Convert traffic you already get — lean to proven CTAs only

**Evidence (Vercel ~90d to mid-Nov):** hero Call ~15 uniques; header_mobile WA+Call ~10; police banner ~1; form starts rare but ~53% complete once started; Book completions **unmeasured** (telemetry broken).

**What to do:**

| Action | Why it survives |
|--------|-----------------|
| Keep **Call primary + WhatsApp secondary** on mobile (hero / header / sticky) | Already your contact engine |
| Do **not** add more chrome (extra banners, mid-page CTA grids) | Iyengar choice overload + your ignore data; banner already proven blind |
| Fix **Cal.com completion** telemetry (`bookingSuccessfulV2` + webhook) before judging Book | You cannot optimise a blind funnel — high confidence this *enables* truth |
| Treat lead form as **secondary** (already demoted in spirit) | Start rate is the failure, not submit plumbing |

**Kill criterion:** If after Cal fix, Book open→complete is terrible → demote Book chrome (reduces choice). If healthy → keep tertiary.

**Recrawl risk:** None for CTA hierarchy; Cal webhook is backend.

---

### A3. Measurement that stops false confidence

| Action | Why |
|--------|-----|
| GSC **Domain** property + filter UK + brand queries weekly | See real UK brand demand without www/apex mind games |
| Scoreboard Friday: unique `call_click` + `whatsapp_click` + `booking_completed` + `lead_form_success` (your Week 0 definition) | Business metric, not vanity CTR |
| Separate **GBP / saved number / referral** contacts from website proxies when you know them | Prevents blaming the site for off-site reality |

**Recrawl risk:** None.

---

## Tier B — Medium confidence (works if executed honestly)

### B1. Paid search on **brand + honest UK intent** only

**Evidence:** Organic pos ~25–35 on `criminal solicitors london` etc. gets a drip of clicks but you are not a solicitor firm — scaling organic here means winning confused intent or losing to firms forever. Paid lets you **buy** brand defence and narrowly honest queries without a site rewrite.

**What to do:**

- Exact/phrase: brand terms (`astons law`, misspellings if cheap).  
- Only expand to non-brand where landing page + offer are honest (e.g. Direct Access / criminal defence London) and you accept solicitor-click waste or negative exact match solicitor-only terms.  
- Land on home or fees — URLs that already show Call behaviour — **not** thin PA pages.  
- Cap budget; kill any query with clicks and zero contacts in 14d.

**Stress:** Expensive in criminal vertical. **Will work** for controllable UK clicks; **not** guaranteed profitable. Measure cost per website contact.

**Recrawl risk:** None (Ads ≠ organic refresh).

---

### B2. Host truth (verify only — don’t flip)

**Evidence:** www already 308→apex; www still *reported* as strong in GSC.  

**What to do:** Confirm redirect + canonical consistency. Change tags **only** if they still advertise www as canonical against the 308. No title/content in the same deploy.

**Will work for:** Clean metrics and long-term signal merge.  
**Will not:** Suddenly create UK conversions.  
**Risk:** Medium if you force a host war; Low if verify-only.

---

### B3. Protect URLs that already earn non-junk clicks

**Evidence:** `/timescales` 38 clicks, `/guides/first-24-hours-after-arrest` 38, `/about` 20 (3mo).  

**What to do:** Don’t rename, don’t batch-rewrite titles, don’t “refresh” them. Optional: one human title **after** home 14d readout, one URL, with kill switch if that URL’s UK clicks drop.

**Will work for:** Not losing the few organic situation clicks you have.  
**Will not:** 5× traffic. Doubling them is still ~+0.8 clicks/day.

---

## Tier C — Explicitly rejected as “will work” (from stress test)

| Idea | Why rejected |
|------|----------------|
| Police-station content deepen → custody pipeline | SERP intent = solicitors; ~0 clicks on police/arrest queries |
| Self-ref hreflang / locale tags → kill US-spelling junk | Impr already 96% UK; wrong mechanism |
| Mass practice-area SEO / more thin pages | Dead in GSC; helpful-content risk; refresh trauma |
| Sitewide title pipes | Failed before; project lock; doesn’t fix intent |
| More CTAs / louder urgency chrome | Vercel: banner dead; choice overload |
| Organic climb to #1 on `criminal solicitors london` as growth plan | Profession mismatch; even page-1 on wrong queries gets ~0% CTR for you elsewhere |

---

## The only causal chain that survives

```
More people who already want Astons / a Direct Access barrister
        ↓
Land on pages that already convert (home, clear Call/WA)
        ↓
One-tap Call or WhatsApp (proven)
        ↓
Know Book completions (fix telemetry)
        ↓
Optional: paid brand + honest queries to buy what organic can’t
```

Organic “appear in more searches” is **off** this chain unless those searches are **brand** or pre-qualified Direct Access directory traffic.

---

## 30-day scoreboard (pass/fail)

| Metric | Pass | Fail |
|--------|------|------|
| Brand query clicks (GSC, 28d) | Up or flat with impr up | Down after brand-surface work |
| Website contacts (unique Call+WA+book complete+form) | Up or flat | Down after CTA/chrome changes |
| Cost per contact (if Ads on) | Tracked; kill losers | Spend with zero contacts 14d |
| Book funnel | Known open→complete rate | Still blind after webhook ship |

---

## Bottom line

**What will work:** brand + Direct Access directories + referrals (+ optional paid brand), and converting arrivals on Call/WhatsApp — with measurement that tells the truth.

**What will not:** another organic SERP engineering programme dressed as conversion strategy. The stress test didn’t “discount everything” by accident; it showed those levers never had the arithmetic to matter.
