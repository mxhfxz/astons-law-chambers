# EH page — situation + context callout rethink

**Date:** 2026-12-08  
**Page:** `/practice-areas/driving-offences/exceptional-hardship-special-reasons`  
**Trigger:** User rejection of AI-bias urgency / scare framing; callout earns no conversion or comfort.

---

## What failed (exact strings)

| Slot | Current | Problem |
|---|---|---|
| `situation` | `The licence is usually already at risk. Call before the hearing — the wrong argument wastes it.` | Loss framing + invented urgency + blame. Not human barrister tone. Not unlocked comfort language. |
| `context.eyebrow` | `Wrong argument, wasted hearing` | Scare / reprimand overline. Red emergency styling amplifies it. |
| `context.title` | `Pick the route that matches the penalty.` | Imperative “pick” = coachy AI. User is not choosing a product SKU. |
| `context.body` | Drink/drug → special reasons; 12 points → EH + links | The **only** useful bit — orientation. Buried under theatre. |

The card’s visual job (bordered spotlight) implies “act now / warning.” The content does not give a next step, a deadline, or reassurance. It restates what the two H2s below already explain. So the spotlight is empty calories.

---

## Research (not AI default)

| Source | Finding | Apply here |
|---|---|---|
| **Unbounce Conversion Benchmark** | Fear-associated words **hurt** conversions in **Legal** (and Health/Travel) | Kill “wasted”, “at risk”, “wrong argument” |
| **NN/g — interface copy / dark patterns** | Scare tactics and loss accentuation push regretful choices; artificial urgency is manipulative | No fake hearing-waste countdown |
| **Legal CRO practice** | Urgency only when factual (court date, custody clock). Pair with clarity + low-pressure next step | EH page: no station clock; hearing prep is calm |
| **Design-system callout guidance** | Use once; for change users may miss, legal time-sensitive fact, or a clear CTA — not permanent body that belongs in structure | Dual-route explainer already has `detailSections` H2s |
| **Baymard (banners)** | Don’t elevate permanent content into “attention” chrome; that devalues real alerts | Either drop the card or make it a genuine orientation aid |

**AI bias pattern to avoid:** alarmist eyebrow + imperative title + “call before X or you lose Y.” That is default LLM legal-CRO paste. Barrister pages win on **clarity and composure**.

---

## Does this page need a context card at all?

**Job of a callout on EH:** answer one mid-funnel question in 10 seconds:  
“Am I in special reasons territory or exceptional hardship?”

That orientation **can** comfort (reduces wrong-path anxiety) **without** scolding.

But the page already does that with:

1. `heroLead` (already states the two different questions)  
2. Two `detailSections` H2s  

So options:

| Option | What | CRO / UX verdict |
|---|---|---|
| **A — Remove `context`** | No bordered card. Situation becomes a calm one-liner. Dual routes live in H2s only. | Cleanest. Spotlight only when it adds something. **Recommended default.** |
| **B — Keep card, rewrite to orientation** | Eyebrow factual; title names the fork; body is the map + links. No blame, no “call or else.” | Valid if you want a scannable fork above the long sections. |
| **C — Replace card with inline sentence only** | Stronger `situation`; no card. | Same as A with slightly richer lead-in. |

**Recommendation:** **A** (remove callout). If you want a fork reminder visible before scrolling the two long sections, use **B** with calm copy below.

Note: removing `context` also moves Get in touch banner to the **top** slot in the current renderer (`cta-top` when no context). That may be better CRO on this page (calm page + early soft CTA) — or we keep a quiet orientation card (B) if you prefer CTA above FAQ. Flag for your call.

---

## Proposed wording (for unlock)

### Situation (replace)

**Preferred:**
> Special reasons and exceptional hardship are different arguments for different penalties. The sections below set out which is which.

**Alt (slightly warmer):**
> These are sentencing arguments after a guilty plea or conviction. Which one applies depends on the penalty the court is dealing with.

### If Option A — remove context entirely

`context: undefined` (or delete the field).

### If Option B — calm orientation card

- **eyebrow:** `Two arguments`  
- **title:** `Special reasons and exceptional hardship are not the same.`  
- **body:** `Special reasons look at how the offence happened — used where an obligatory ban or points would normally follow, including many drink driving and drug driving cases. Exceptional hardship looks at what a totting-up ban would do to other people — only when twelve or more points are in play. See Speeding & Totting-Up Bans.`  
  (with same internal links as now on drink / drug / totting)

**Rejected patterns (do not use):**
- wrong / wasted / at risk / act now / call before / pick the route  
- “usually already” loss hedges  
- Red-urgency tone for a non-custody, non-plea-clock page

---

## Knock-on for other driving pages (later, not this edit)

Similar urgency theatre exists on drink/drug (`Act before plea` / `Call before you plead`). Revisit those with the same rule: factual stake OK; scolding + fake urgency not. Separate unlocks when we touch those pages.

---

## Ask

1. **A** remove the card + new situation string  
2. **B** keep card with calm copy above  
3. Your exact alternate strings
