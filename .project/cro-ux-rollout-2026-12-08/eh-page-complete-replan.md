# Exceptional Hardship & Special Reasons — complete page replan

**Date:** 2026-12-08  
**URL:** `/practice-areas/driving-offences/exceptional-hardship-special-reasons`  
**Status:** Plan only. No ship until copy unlock.  
**Sources used (not NN/g-only):** GOV.UK content guidance + Service Manual; Content Design London (Sarah Winters); Unbounce Conversion Benchmark (legal); CXL long-form; Baymard readability / banners; prior SC law stamps (Oct 2026). NN/g cited only where it adds a distinct point.

---

## 1. What’s broken (system view)

| Slot | Current job | Failure |
|---|---|---|
| **Hero lead** | Mixes fork explanation + Direct Access convert | Info and conversion in one breath (user’s point). Repeats what body will say. |
| **“What is {title}?”** | Template H2 + definition + situation | Awkward H2 for a dual topic. Definition and situation both restate “two different arguments.” **GDS: do not repeat the summary in the first body paragraph.** |
| **Context card** | Removed | Correct — wasn’t a CTA. |
| **detailSections** | Real education | Keep; this is the page’s core. |
| **Process / prep** | Hearing flow | Keep; trim any overlap with FAQ. |
| **Why Astons** | Conversion / who instructs | Correct layer — keep here, **not** in hero lead. |
| **Get in touch card** | Generic convert | Needs micro-CTA plan (separate doc); not a second brochure. |
| **FAQ** | Objections | Keep; “are they the same?” is fine *once* here if hero doesn’t already lecture it three times. |

The page currently **teaches the same fork four times** (hero, definition, situation, FAQ) and **sells once too early** (DA in hero).

---

## 2. Research principles (verified, multi-source)

| Source | Rule | Apply |
|---|---|---|
| **GOV.UK — clear structure** | Frontload; **do not repeat the summary** in the first body paragraph; descriptive H2s; inverted pyramid | One summary (hero). Body advances. |
| **GOV.UK Design System — lead** | Lead paragraph **once** per page | `heroLead` = only lead. No second “situation” echo. |
| **GOV.UK — user needs** | Publish only what’s needed for the task | Task = understand which argument + what hearing needs; convert elsewhere. |
| **Content Design London** | First 15–20 words = “am I on the right page?”; 80/20; subheads tell the story; structure = user mental model | Hero = right-page. H2s = Special reasons / Exceptional hardship / Hearing / Prep. |
| **Unbounce legal benchmark** | Legal tolerates ~600 words + some hard words; **fear words hurt** legal CVR | Depth OK; no “at risk / wasted / wrong”. |
| **CXL long-form** | Long pages convert for high-stakes when **each section removes an anxiety** — not when they pad | Keep sections that answer a real question; cut duplicates. |
| **Baymard** | Line length / don’t elevate permanent info into banner chrome | No fake spotlight cards for orientation. |
| **SC guidelines** | Dual regimes remain real law (Oct 2026 updates) | Education stays accurate; currency already researched. |

**Info vs conversion (hard split):**

| Layer | Allowed content | Forbidden |
|---|---|---|
| **Information** (hero lead → prep → FAQ) | Definitions, differences, hearing mechanics, evidence | Direct Access, “instruct us”, Book/Call sales lines, “today” |
| **Conversion** (hero **buttons** already present; Why Astons; micro-CTA; aside; FinalStrip) | Who / how to instruct; Book / Call / WA | Re-teaching the legal fork |

---

## 3. User jobs (order the page by these)

1. **Am I on the right page?** (special reasons and/or exceptional hardship)  
2. **What is special reasons?**  
3. **What is exceptional hardship?**  
4. **What happens at the hearing?**  
5. **What should I have clear beforehand?**  
6. **Common sticking points** (FAQ)  
7. **If I want help — who / how?** (conversion only)

Mobile: subheads must carry the story alone (CDL). Thumb reaches conversion in header/hero already; mid-page convert once after prep.

---

## 4. Proposed IA (single coherent flow)

```
Hero
  H1: Exceptional Hardship & Special Reasons
  Lead: INFO only — right-page + one-line fork (no DA)
  CTAs: existing Book / Call (conversion chrome — already in template)

Body (INFO)
  [Optional short “What these are” — ONE para, no second fork lecture]
  OR skip “What is” fluff and go straight to:
  H2 Special reasons
  H2 Exceptional hardship
  H2 What usually happens at the hearing
  H2 What to have clear before the hearing

Conversion beat 1
  Why Astons Law Chambers  (existing instruct block)

Conversion beat 2
  Micro-CTA (Book primary) — thin, contextual — see inline-cta plan

INFO close
  Common questions

Chrome
  Aside (Related areas + Related articles; navy Book box — no station)
  FinalStrip
```

**Template note:** `pa-detail` always prints `What is {title}?`. For this dual page that H2 is weak. Options:

- **T1 (preferred):** Keep template; make `definition` the *only* “what these are” para; **`situation` empty string or omit** so nothing repeats under it. Accept awkward H2 until a wider template unlock (“What these arguments are” / hide What-is when flag set).  
- **T2 (needs unlock):** Add `hideWhatIs?: true` or custom `introHeading` for dual-topic pages — styleguide touch.

Recommend **T1 now**; flag T2 as follow-up.

---

## 5. Proposed copy map (for unlock — exact strings)

### heroLead (INFO only — replaces current mixed lead)

> Special reasons look at how the offence happened. Exceptional hardship looks at what a totting-up ban would mean for other people.

*(No Direct Access sentence here. That lives under Why Astons.)*

### definition (INFO — advances; does not restate the fork)

> Both are sentencing arguments after a guilty plea or conviction, not defences to the charge. They are heard in the Magistrates’ Court when an obligatory ban, obligatory points, or a totting-up ban is in play.

### situation

> *(remove / empty)* — GDS: don’t repeat the lead.

### detailSections — keep structure; light edit only if needed for non-repetition

**Special reasons** — keep current substance (offence facts; burden; discretion; not personal hardship).  
**Exceptional hardship** — keep current substance (totting only; others; sworn evidence; 3-year reuse).  
Ensure first sentences don’t parrot heroLead verbatim — they can open with *when it applies*, not “they are different.”

### process / actions / faqs

Keep; FAQ “Are they the same?” stays as the **one** explicit comparison Q&A (scanners who jump to FAQ).

### Why Astons

Unchanged block (conversion). Optionally ensure one line covers Direct Access (already does).

### Micro-CTA (conversion — separate unlock)

Above FAQ, Book primary. Optional line (pick later):  
`Book a consultation to talk through which argument applies.`  
Or buttons only.

---

## 6. What gets deleted / moved

| Remove from INFO | Move to |
|---|---|
| “On a suitable private case… instruction directly” in hero | Why Astons (already) |
| Situation line that repeats the fork | Deleted |
| Context callout | Already deleted |
| Generic long Get-in-touch blurb | Micro-CTA plan |

---

## 7. Consistency checklist (page must pass)

- [ ] Fork explained **once** in hero, deepened in sections — not three paraphrases  
- [ ] No conversion claims in lead / definition / detail / process  
- [ ] Conversion only in: hero buttons, Why Astons, micro-CTA, aside, FinalStrip  
- [ ] No fear / urgency theatre  
- [ ] Mag Court / totting / drink / drug links stay in INFO where natural  
- [ ] SERP untouched  
- [ ] Mobile: H2s alone make sense; one mid-page primary CTA  

---

## 8. Implementation order (when approved)

1. Unlock heroLead + definition + empty situation (strings above or your edits)  
2. Ship those three fields only on EH  
3. Then micro-CTA wiring (Book) per inline-cta plan  
4. Template `What is` heading unlock later if you hate the dual-title H2  

---

## 9. Decision ask

Reply with:

1. **Approve heroLead + definition** as written (situation cleared), or paste edits  
2. **T1** keep “What is {title}?” for now vs **T2** unlock custom intro heading  
3. Micro-CTA: **buttons only** vs exact one-line string
