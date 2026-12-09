# Inline CTAs / callouts — research plan (2026-12-08)

**Constraint:** Proven UX/CRO only. No long sales copy. No scare. Mobile = highest ROI. Copy/SERP locks. Sticky bar remount needs separate unlock (removed 2026-12-05).

**Current problem:** Mid-page grey card is generic (“Get in touch” / “Book a consultation or call for legal support today”) + 2–3 equal-ish actions. Not page-aware. On EH after removing the fake context card, this banner is now the only bordered spotlight — and it still doesn’t earn it.

---

## 1. What the research actually says

| Source | Finding | Implication for Astons |
|---|---|---|
| **NN/g — fold** | Above-fold gets ~84% more attention; people scroll if the top promises value | Hero CTAs already carry first contact. Mid-page CTA is for people who *finished a chunk* of reading — not a second brochure. |
| **NN/g — choice overload** | More options → more effort, more abandon | Mobile mid-page: **one primary** action. Secondary as text link or single quieter control — not a three-button row. |
| **Unbounce** | CTA must match **intent**; legal fear words hurt; generic “contact us” underperforms specific next-step labels | Generic “Get in touch” + “legal support today” is low-intent paste. Better: name the **next step** for *this* page type. |
| **HubSpot / law A/B (cited industry)** | Contextual / personalized CTA labels beat generic | Per-cluster primary: Call (custody) vs Book (hearing prep) vs Message (async). |
| **CRE sticky CTA win** | Sticky helped on **long** pages after scroll past the form | Useful later — but sticky was **deliberately unmounted** sitewide 2026-12-05. Don’t remount without unlock + A/B. |
| **Online Dialogue — 33 sticky tests** | Sticky wins more on **mobile**, often in late-funnel; **hurts orientation pages** | PA educational pages ≈ orientation. Prefer **inline** contextual CTA over always-on sticky. |
| **Baymard — banners** | Sticky eats 15–20% mobile viewport; if not that important → inline or dismissible | Inline mid-page OK if short. Don’t add another persistent chrome. |
| **Conversion Sciences (mobile)** | Mobile = thumb; people scroll far; put a CTA where engaged readers finish | One CTA after the educational stack (before FAQ) is the right *moment* — if the copy matches that moment. |
| **Material / UX Movement** | One high-emphasis button; stack on mobile; primary last in vertical scan | Full-width primary on mobile; don’t side-by-side Book + Message as equal. |

**Your site’s own telemetry (earlier session):** Hero Call and header Call dominate. Mid-page generic boxes are weak. So improving mid-page means **raising relevance**, not adding more chrome.

---

## 2. Diagnosis of the current Get-in-touch card

| Element | Issue |
|---|---|
| Title “Get in touch” | Channel label, not a next step |
| Sub “…legal support today” | Sales filler; “today” = soft false urgency |
| Book + Message (+ Call on mobile) | Choice overload on small screens; Book primary may be wrong for custody pages |
| Same card every PA | Zero context after user just read EH / knife / drink content |
| Bordered off-white card | Spotlight with no unique job vs FinalStrip below |

**Gain rule (your bar):** Spotlight only if it moves a needle — usually **one clear action** at a **decision moment**.

---

## 3. Principles for Astons (locked to research)

1. **One job per inline CTA** — one primary channel for that page cluster.  
2. **Short** — title ≤ ~6 words; optional one factual line; no paragraph.  
3. **Contextual, not clever** — reflect page state (custody / hearing / licence), not slogans.  
4. **Mobile stack** — full-width primary; at most one secondary as outline or text link.  
5. **No fear, no “today”, no “don’t wait”.**  
6. **Don’t duplicate FinalStrip** — mid-page = quiet next step; dark strip = end-of-page still there.  
7. **Sticky remount = separate unlock** — not part of this plan unless you ask.

---

## 4. Recommended model: contextual micro-CTA (not a second brochure)

Replace the generic banner with a **thin** inline CTA driven by page cluster:

```
[optional 1-line context]
[1 primary button — full width on mobile]
[optional 1 secondary as text link]
```

### Cluster → primary (intent match)

| Cluster | User moment after reading | Primary | Secondary (optional) |
|---|---|---|---|
| **Custody / station** (knife, ABH, drink/drug at station, police page) | Need advice *now* | **Call** `tel:` | Message (WA) as text link |
| **Hearing / licence** (EH, totting, Mag Court–heavy) | Want a booked slot | **Book a consultation** | Call as text link (md+ already in header) |
| **Default PA** | Mixed | Keep **Book** primary *or* match aside (red box pages → Call) | One secondary max |

This matches Unbounce “CTA ↔ intent” and NN/g “fewer choices.”

### Copy shape (examples for unlock — not shipping yet)

Keep labels close to **existing site strings** where possible (Book a consultation / Call now / Send a message).

**EH / hearing-prep example:**
- Title: `Book a consultation` *(or keep section quiet: no H2 — just buttons)*  
- Line (optional): `Ask which argument applies before the hearing.`  
- Primary: Book  
- Secondary link: `Or call 07922 247 999`

**Custody example (knife):**
- Line: `If you are at the station, call before the interview.` 🚩 operational — only if you unlock  
- Primary: Call now  
- Secondary link: `Or send a message`

**Anti-patterns to refuse:**
- “Get in touch” as headline  
- “legal support today”  
- Three equal buttons  
- Long reassurance essays inside the card  

---

## 5. Placement (where the needle moves)

| Placement | Verdict |
|---|---|
| **After educational stack, before FAQ** | **Keep** — Conversion Sciences “dripping pan” for deep scrollers; matches mid-funnel “I understand enough to act” |
| After every H2 | **No** — banner blindness + noise |
| Top (cta-top) when no context | **Demote** — competes with hero; research says orientation pages don’t need early second CTA block |
| FinalStrip | **Keep as-is** — end-of-page; different chrome |
| Aside (desktop) | **Keep** — already contextual (red vs navy). Mobile: aside drops below — don’t rely on it for mobile ROI |
| Remount sticky | **Hold** — unlock + test only; conflicts with 2026-12-05 removal |

**Placement rule for PA renderer:**  
Always inject **one** micro-CTA in the **above-FAQ** slot (decision moment).  
**Stop** using the top slot for the generic card (or make top slot empty). Removes double-CTA + early generic spotlight.

---

## 6. Implementation shape (when you unlock)

1. Extend PA data with optional `inlineCta?: { line?: string; primary: 'call' | 'book' | 'whatsapp' }` — defaults by cluster (custody vs hearing).  
2. Rewrite `getInTouchBannerHtml(area)` → short contextual micro-CTA; reuse Button recipes only.  
3. Styleguide: document “PracticeInline CTA” (one primary, mobile full-width, no sales subcopy).  
4. **Ship on EH first** as the pilot (you’re already scrubbing that page).  
5. Measure 2 weeks: `practice_area_get_in_touch` Call/Book/WA vs prior; compare to hero/header.  
6. Only then roll to driving → violent → drugs.

**Copy:** every new `line` string needs your exact unlock. Button labels can stay existing (“Book a consultation”, “Call now”, “Send a message”).

---

## 7. What we will not do

- Remount sticky/FAB without explicit unlock  
- Invent long “why call us” blurbs  
- Fear / countdown / “today only”  
- New card skins outside styleguide  
- SERP changes  
- Three-channel equal button rows on mobile  

---

## 8. Decision ask

1. **Approve model:** one contextual micro-CTA above FAQ; kill generic top banner; cluster-based primary (Call vs Book).  
2. **Pilot page:** EH first?  
3. **Unlock lines** for EH (pick or paste):  
   - A: no line — buttons only  
   - B: `Ask which argument applies before the hearing.`  
   - C: your exact string
