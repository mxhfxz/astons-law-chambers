# Police call-out visibility + light vs dark hero (evidence only)

**Date:** 2026-11-15  
**Constraint:** recommendations from Vercel data + primary UX/academic research — not SEO listicles.

---

## Part A — Show police station call-outs without killing conversion

### What the data says (90d, astonslaw.com)

| Surface | Unique converters (Call/WA/Book) | Verdict |
|---|---:|---|
| `hero` | 17 | Strongest Call surface |
| `header_mobile` | 11 | Strong |
| `sticky_bar` | 6 | Real |
| `hero_form_custody` | **3** | Custody-specific path works |
| `home_final_strip` | 3 | Works (copy already mentions police station 24/7) |
| `police_station_hero` / `aside` | 1 each | Low traffic page (~14 visitors/28d earlier) |
| `police_banner_*` | 1 each | **Failed as always-on chrome** |

On `/police-station-representation` itself: only **2** call + **1** book in 90d — offering page is under-visited, not under-messaged.

### Already on the site (banner not required)

- Mega menu: “Police Station Representation” + red “Police station — 24/7” panel with Call  
- Mobile nav: “Police station — 24/7”  
- Dedicated page + emergency aside styling  
- Final strips sitewide: “Available 24/7 for police station representation…”  
- Home body links to police-station representation  
- Sticky Call / header Call (generic but is the conversion path for emergencies)

### Evidence-based recommendation (ranked)

**1. Do not restore the full-width red sticky banner**  
Fails NN/g banner blindness + your own telemetry.

**2. Keep emergency emphasis where intent is already police**  
- Dedicated `/police-station-representation` (hero Call primary — already pattern)  
- Mega/mobile “Police station — 24/7” (already present)  
- `hero_form_custody` path (already converts)  

**3. Best conversion-aligned “show the offering” move: get more people onto the police page / Call, not more chrome**  
Arithmetic: police page is starved (~few visitors/week). Strengthening discoverability from high-traffic pages via **existing** internal links / nav (already exist) + SEO/intent traffic later beats another global strip.

**4. If client needs a visible sitewide cue without a banner**  
Prefer a **quiet, non-ad-like** cue next to surfaces that already convert:

- Sticky bar / mobile header Call remains primary action (don’t dilute with a second loud promo)  
- Optional later (needs your exact copy approval): a single short line in sticky or under header Call — **not** a second full-bleed red bar  

Until copy is supplied, **no new strings**.

**5. Surgical red is fine; sitewide red is not**  
Keep `btn-inverse-emergency` / red accents on the police page aside. That matches Fogg: prompt at high motivation + high ability (already deciding to call for custody).

### What to tell the client (evidence framing)

The offering is already stated in nav, mega menu, police page, and closing strips. The thing that failed was the **always-on ad-like top bar**. Conversion comes from **Call/WhatsApp**, not from repeating “24/7” in a ignored banner.

---

## Part B — Light site (black text) vs dark hero (white text)

### What Astons is today

Hybrid: **dark heroes** (white text) + **light body** (navy/black text). Not a full dark website.

### Proven research (not blogs)

1. **NN/g — Dark Mode vs Light Mode**  
   For normal (or corrected) vision, **light mode (dark text on light background) tends to win on visual acuity and proofreading**. Recommend light as default for reading; offer dark as a preference/accessibility option. Aesthetic preference ≠ better performance.

2. **Positive polarity / luminance (Buchner & Baumgartner and related Human Factors work)**  
   Dark letters on light backgrounds usually outperform light-on-dark for reading; much of the advantage tracks **higher overall display luminance**, not “light good / dark bad” as a slogan.

3. **Contrast studies (e.g. Zuffi et al. 2007 HCI)**  
   Light text on dark can be harder; luminance contrast must be high either way.

4. **Night / low ambient (IEEE Access 2021 and follow-ons)**  
   Mixed: some night/low-light conditions favour dark mode for fatigue; users often still *prefer* light from habit. Context-dependent — not a mandate to lighten heroes.

5. **Conversion A/Bs**  
   Mixed/anecdotal (e.g. one Wrike dark landing win; NextAfter light-vs-dark click test **inconclusive**/underpowered). **No robust, replicated finding that “all-light legal sites convert more.”**

6. **Criminal-defence CRO literature** (agency, weaker evidence class)  
   Often recommends serious/dark urgency for arrest traffic — aligns with your dark heroes but is **not** academic proof.

### Implications for Astons conversion

| Change | Evidence-backed expectation |
|---|---|
| Keep hybrid (dark hero + light body) | Matches urgency cue in first viewport + positive polarity for long reading below — no forced flip |
| Sitewide light heroes (black on white) | May help **long-form reading comfort**; **no strong proof** of higher Call/WA conversion for this niche; risks flattening urgency signal |
| Full dark site | Worse for long reading (NN/g); contradicts body already being light |

**Stress test:** Your converting surfaces are Call/WA chrome and hero Call — hierarchy and friction matter more than hero fill colour. Flipping polarity without fixing choice overload / traffic is low EV.

### Will a light-hero change affect **site visits**?

**Direct SEO ranking:** Google does **not** rank on “dark vs light.” Colour alone does not add/remove URLs from the index.

**Indirect visit risk (real but not IndexNow-scale):**

| Risk | How |
|---|---|
| Engagement shift | If bounce rises or time-on-page drops after a big visual change, rankings can drift **over weeks**, not overnight |
| Layout / CWV | Bad implementation (CLS, font/contrast bugs) can hurt |
| Brand recognition | Returning visitors may feel “wrong site” briefly |
| Content/meta/sitemap unchanged | Visit crash like a botched IndexNow/NAP churn is **unlikely** if you only change CSS tokens/hero backgrounds |

**Safer if you ever test:** one high-traffic template (e.g. home hero only) as a time-split or Flags A/B; measure Call/WA unique visitors + bounce — do **not** sitewide-restyle in one push.

### Verdict

- **Police offering:** keep banner off; lean on nav/mega/police page/final strips/Call; grow police-page traffic; red only where intent is police.  
- **Light vs dark:** no evidence mandate to kill dark heroes for conversion; light body already correct for reading; a full light-hero migration is a **brand/CRO experiment**, not an SEO necessity, and should not be blamed for or expected to cause a visibility cliff if content/URLs stay put.

---

## Ship note — mobile header WA + home FAB Book (2026-11-15)

- Mobile header: ghost outline WhatsApp icon left of menu (`header_wa_icon`).
- Homepage scroll FABs: Book + Call (WhatsApp removed from FAB; sticky on non-home unchanged — still Call/Book/WA).
- Measure: `header_wa_icon` vs former `hero_wa_fab`; new `hero_book_fab`; total call/WA/book uniques.
