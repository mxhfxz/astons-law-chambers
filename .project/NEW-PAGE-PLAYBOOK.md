# New page playbook — single source of truth

**Set 2026-12-19. Always follow this file when researching, drafting, or building any new or rewritten page.**

This connects every standing rule, style guide, and user preference in one place so nothing is missed because it wasn't re-stated in the prompt.

---

## 1. Linked source-of-truth files

| Area | File |
|---|---|
| Page priority & tree | `.project/PAGE-EXPANSION-ROADMAP.md` |
| Writing voice & fields | `.project/sub-pages/prose-rewrite-task.md` |
| Entity-first cadence | `.project/seo-human-technical-balance-2026-11-21/about-voice-lock-25br.md` |
| Anti-AI prose | `/Users/mahfuzpholby/.claude/skills/avoid-ai-writing/SKILL.md` |
| Hero & page IA | `.cursor/rules/page-hero-and-trust-ia.mdc` |
| No lazy formulae | `.cursor/rules/no-lazy-page-formulae.mdc` |
| Research currency | `.cursor/rules/research-currency-2026.mdc` |
| URL slugs | `.project/URL-SLUG-RULES.md` |
| SERP / meta lock | `.cursor/rules/serp-copy-lock.mdc` + `.project/impressions-clicks-alignment-2026-12-09/findings.md` |
| Schema lock | `.project/SCHEMA-LOCK.md` + `.cursor/rules/schema-minimal.mdc` |
| UI & design system | `lib/styleguide-spec.ts` + `/styleguide` + `.cursor/rules/ui-oop-component-library.mdc` |
| Direct workflow | `.cursor/rules/user-workflow-direct.mdc` + `CLAUDE.md` |
| **GSC data (16 months, sitewide)** | `~/Downloads/astonslaw.com-Performance-on-Search-2026-12-17 (4)/` — 15 Aug 2025 to 14 Dec 2026 (`Queries.csv`, `Pages.csv`, `Chart.csv`, etc.). Page-filtered 16-month exports: the other `…-2026-12-17*` folders. |
| **Vercel** | Already connected (Web Analytics, deployments). |

**Data rule:** GSC and Vercel are already available. Never try to reconnect the GSC MCP or Vercel, and never ask the user for GSC data. Read the export above. Only ask for a new export if the user says the data needs refreshing.

---

## 2. Non-negotiable rules (summary)

### Workflow & chat split
- **Content chat:** research, findings, and drafts only (`.project/...`). Never edits website code.
- **Website chat:** implements approved copy into `app/`, `lib/`, `content/`, `next.config.mjs`.
- **User instruction = approved.** Never ask whether Ghulam needs to sign off.
- **Plain English** in every chat reply. No riddles, no filler.

### Research currency
- Check primary sources **as they stand on the session date** (Sentencing Council "last updated" stamp, `legislation.gov.uk` up-to-date stamp, CPS, GOV.UK).
- Never stop at an old "effective from" date when a 2026 amendment exists (e.g. Sentencing Act 2026 changes of Mar / May / Oct 2026).
- Write findings to `.project/<topic>-YYYY-MM-DD/findings.md` before drafting.

### Demand & long-tail research (source rule — 2026-12-19)
- **Order of sources:** start with real numbers in the **GSC export**, then branch out to **forums** (beyond Reddit — e.g. Mumsnet, Netmums, Quora, MoneySavingExpert, AnswerBank) to see the exact wording real people use and what they need help with.
- **Never use other law firms** as a source for SEO, FAQs, or topic ideas. Legal facts must still be verified against primary sources (legislation, Sentencing Council, CPS, GOV.UK, police policy).
- **Article trigger:** if a question appears in both forums and search metrics and shows signs of being a needle mover, **suggest it as a standalone article** on the website rather than burying it in an FAQ.

### Writing style & voice
- **Natural human English.** Never clunky passive titles (e.g. "How much time can you serve for armed robbery?", not "How long is served for robbery?").
- **Hedged legal wording:** "courts may", "judges may", "the prosecution would have to". Never "it will be X".
- **Third person in body.** No "we", "our", "us". "Astons Law Chambers" is the subject when referring to the firm.
- **No AI-isms:** no rhetorical questions, no rule-of-three lists, no hollow intensifiers ("specialist", "highly", "dedicated", "comprehensive"), limit em dashes.
- **No case names** (e.g. *R v Jogee*). Statute section numbers only when verified current to the session date.
- **No practitioner name** in the hero or above the fold. No portrait references.
- **Flag operational claims with 🚩** (confidentiality, response times, availability, legal aid, fees, "first call free"). Only `"provides police station support at any hour"` is approved availability wording — never `"attends"`.
- **Confirmed standing facts — never re-flag or ask again (client-confirmed, sitewide):**
  - Astons Law Chambers is not a legal aid contract holder; where legal aid applies, it is arranged through a partner solicitor firm.
  - The 4.9 Google Reviews tile is backed by 20+ verified reviews and stays.

### Hero & page structure
- **H1:** what the page is. No slogans or firm branding.
- **Hero lead:** fewer than 3 sentences (prefer 1). Must weave **(a) anchor** (visitor knows they're on the right page) + **(b) how Astons helps** (Direct Access on a suitable private case, BSB-safe) into **one coherent thought**. Never bolt a firm sentence onto a law sentence.
- **One job per section.** Never repeat the same point across hero, `definition`, `situation`, body, and callout.
- **No lazy formulae:** do not clone another offence's layout or add checklist cards this page doesn't need.
- **Context cards are banned (2026-12-19).** Never set the `context` field. That slot is the light Get-in-touch CTA; filling `context` replaces it with a grey fact card. Any content belongs in the page sections (`definition`, `situation`, `detailSections`, FAQ).

### URL slugs (`.project/URL-SLUG-RULES.md`)
- **2–4 words** per slug segment (hard cap: 5 words / ~40 chars). A label, not a sentence.
- Strip question words and filler (`how`, `what`, `why`, `do`, `you`, `can`, `a`, `the`, `for`, `of`).
- Never repeat the parent folder in a child slug.
- Lowercase, hyphens only, no trailing slash, no dates.
- Never rename already-live URLs without an explicit 301 redirect plan.

### Meta titles & descriptions
- **Human copy only.** No keyword pipes (`A | B | C`). Never put `"barrister"` into SERP titles or descriptions. Use `"Defence Lawyers"` or `"Criminal Defence"` variants.
- **Meta description (≤ 155 characters):** must include a **page-specific CTA** (never a generic bolt-on) with the phone number **`07922 247 999`** and email **`info@astonslaw.com`** if both fit within ~155 chars (otherwise phone number only).
- **Disclosure:** every unlocked SERP change must be listed in the chat reply (file, before → after).

### Schema
- **Existing live patterns only.** No new `@type` without the user naming it.
  - Sub-page / Level 3: `BreadcrumbList` + `Service` + `FAQPage` (only when visible `faqs` exist, matched character for character).
  - Article (`hand` profile): `Article` + `BreadcrumbList` (no `FAQPage` unless visible FAQ).
- Never touch `app/layout.tsx` schema. Disclose any schema change in chat.

### UI & code (Website chat)
- **OOP UI only:** check `lib/styleguide-spec.ts` + `/styleguide` first. Never invent components, tables, or card skins without updating the spec.
- **Tandem diffs only:** smallest additive change. No drive-by refactors.
- **Verify in a real browser** on localhost (HTTP 200, rendered content, titles/metas, no JS errors) — never assume it worked.

---

## 3. Mandatory adversarial audit checklist

**Run this on every draft and every built page before presenting it to the user.**

**Anti-confirmation-bias rule:** Assume your draft has at least 3 flaws and go looking for them. Do **not** tick a box from memory — re-read the actual text, count characters with a script or by hand, and check every claim against the source file. If anything fails, fix it first or flag it plainly.

### A. Research & legal accuracy
- [ ] Every legal claim checked against primary sources current to today's date (2026 amendments checked, not just original effective date).
- [ ] Mode of trial (indictable-only vs either-way vs summary) verified for this exact offence — no blanket "all tried in Crown Court" claims.
- [ ] All legal outcomes hedged ("courts may", "judges may") — zero "it will be X" statements.
- [ ] Zero case citations; any section number verified current.
- [ ] Every unverified or operational claim marked with 🚩.

### B. Copy, voice & IA
- [ ] Read the H1 and title out loud: natural human English? No awkward passive phrasing?
- [ ] Hero lead < 3 sentences, weaves anchor + Astons Direct Access help as one thought (not two bolted halves)?
- [ ] Checked `definition`, `situation`, `process`, `detailSections`, and `faqs` side-by-side: zero repeated points?
- [ ] No `context` field set anywhere (banned — the slot is the light CTA)?
- [ ] Grep/scan for forbidden words: `we`, `our`, `us`, `barrister` (in SERP), `specialist`, `highly`, `dedicated`, `comprehensive`, `attends`, rhetorical questions, rule-of-three lists, excess em dashes.
- [ ] No practitioner name in hero / above the fold.

### C. URL, SERP & schema
- [ ] Slug is 2–4 words (≤ 5 max, ≤ ~40 chars), lowercase, hyphens, no filler, doesn't repeat parent folder.
- [ ] `metaTitle` is human, no keyword pipes, no `"barrister"`.
- [ ] `metaDescription` character count verified (≤ 155 chars), has a **page-specific CTA** (not a bolt-on), includes `07922 247 999` (and `info@astonslaw.com` if it fits).
- [ ] Schema uses existing emitters only; `FAQPage` matches visible `faqs` character for character; no layout schema touched.

### D. Build & browser check (Website chat only)
- [ ] `lib/styleguide-spec.ts` updated if any new route or pattern was added.
- [ ] `npm run type-check` passes with 0 errors.
- [ ] Loaded on `localhost` and verified: HTTP 200, `<title>` and `<meta name="description">` match exactly, body sections render visibly, internal links resolve (no 404s).
- [ ] SERP and schema changes disclosed explicitly in the chat reply.
