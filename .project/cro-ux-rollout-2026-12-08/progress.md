# Progress — CRO / UX rollout — pause 2026-12-08 evening

**Branch:** `preview/article-page-evidence` (local changes; **do not push** until user go-ahead)  
**Pick up:** Exceptional Hardship page hero just fixed; next page work paused by user.

---

## Locked rules this session (alwaysApply)

| Rule | Path |
|---|---|
| Page IA — H1 / hero / info + subtle trust | `.cursor/rules/page-hero-and-trust-ia.mdc` + `.project/PAGE-HERO-AND-TRUST-IA.md` |
| **No lazy page formulae** (NEW) | `.cursor/rules/no-lazy-page-formulae.mdc` + `.project/NO-LAZY-PAGE-FORMULAE.md` |
| Research currency 2026 | `.cursor/rules/research-currency-2026.mdc` |
| Copy / SERP / schema / OOP | existing hard locks — unchanged |

**Hero jobs:** anchor + how Astons helps, **&lt;3 sentences**, prefer 1 — as **one woven thought**, not law sentence + bolted DA/CTA.  
**No lazy:** no paste recipes, checklist bolt-ons, cross-page clones, or shipping incomplete pages.

---

## EH page — where it stands

**URL:** `/practice-areas/driving-offences/exceptional-hardship-special-reasons`  
**File:** `lib/sub-practice-areas.ts` (`slug: 'exceptional-hardship-special-reasons'`)

### Shipped this session (uncommitted)

- Scare / non-CTA context callout removed earlier
- Calm situation that **advances** (offence-linked facts vs sworn evidence) — not urgency theatre
- Body aligned to SC (EH restore **6 Aug 2026**; custody ban extension Oct 2026)
- `showInstructBlock: true` (Why Astons mid-page)
- Internal links + aside Related
- **Hero fixed** after bolt-on rejection → woven one-liner:

> Special reasons and exceptional hardship are different sentencing arguments — how the offence happened versus what a totting-up ban would mean for others — that Astons Law Chambers can take under Direct Access on a suitable private case.

**SERP** (`metaTitle` / `metaDescription`): untouched.

### Findings docs

- `eh-law-2026-12-08.md` — law stamps  
- `eh-hero-fix-2026-12-08.md` — why this hero (not the drink/drug paste)  
- `eh-page-complete-replan.md` — older plan; **hero “INFO only / no Astons” is superseded** by page-hero IA + woven rule  
- `eh-callout-rethink.md` — callout kill rationale  

### Still open on EH (optional later)

- Generic “Get in touch” micro-CTA rewrite → see `inline-cta-research-plan.md` (not shipped)
- Template “What is {title}?” H2 awkward for dual topic — needs unlock if changing

---

## Do not resume with

- Bolting “On a suitable private case, Astons…” onto a separate law sentence (drink/drug/totting still use that pattern — **do not copy it onto EH**; fixing those pages needs their own research + unlock)
- Scare callouts / “wrong argument wasted hearing”
- Inventing SERP titles or FAQ schema
- Pushing without explicit go-ahead

---

## Suggested next (user chooses)

1. User review EH on localhost → tweak hero string if needed  
2. Commit when asked (scope: EH + new rule docs + related CRO files)  
3. **Knife Crime** was named earlier as next SEO priority — pause still holds until user says start  
4. Or Wave 1 other PAs under plan.md — only with per-page research, no formulae  

---

## Quick verify

```bash
# localhost should already be on :3000
open http://localhost:3000/practice-areas/driving-offences/exceptional-hardship-special-reasons
```
