# Schema lock — minimal, visible, unlocked only

**Binding copy:** [`.cursor/rules/schema-minimal.mdc`](../.cursor/rules/schema-minimal.mdc) (`alwaysApply: true`)

**Set:** 2026-12-09 (supersedes soft / partial forms of 2026-11-21)  
**Research basis:** [`.project/schema-research-2026-12-09/findings.md`](./schema-research-2026-12-09/findings.md) — Tier A only (schema.org, W3C JSON-LD, Google, Bing/Copilot, Yandex, OpenAI crawlers). Research **informs** this lock; research **does not unlock** shipping new types.

**Override:** Only if the user **explicitly** names the schema `@type`(s), the page(s), and approves the change in session. Agents may not weaken, “clarify away,” re-interpret, improve, modernise, or replace this with a skill, audit, GEO recipe, “rich results” pass, or competing chat plan.

---

## Why this exists

Agents repeatedly inject orphan `FAQPage`, fake `aggregateRating` / `Review`, HowTo / speakable / padding nodes, marketing `description` rewrites, and duplicate org graphs — then justify it with SEO skills, “AI citations,” CTR, or Google/Bing best practice.

**That path is closed.** Soft reminders failed. Soft “ask yourself if FAQ is needed” failed. Soft “don’t add fluff” failed.

**History (do not repeat):**

- Sitewide layout carried orphan FAQs + fake **4.9 / 41** ratings the homepage never showed → scrubbed **2026-11-21** / **2026-12-04**. **Do not restore.**
- Google **ended FAQ rich results 2026-05-07** (docs removed **2026-06-17**). Adding or keeping FAQ JSON-LD “for Google FAQ stars” is **false**.
- Google AI optimization guide (**updated 2026-12-02**): structured data is **not required** for generative AI features; **no special schema**.
- OpenAI ChatGPT search eligibility = **OAI-SearchBot** crawl access — **not** Schema.org FAQ.
- Bing / Copilot: markup **may** help grounding; it **does not guarantee** citations. Misleading structured data is abuse.

Agents must not invent a “schema for AI / GEO / Copilot” exception. There isn’t one in Tier A vendor docs.

---

## Absolute default

**If the user did not unlock it by naming the `@type` → do not add it, do not expand it, do not “complete” it, do not ship it.**

Silence is not approval. “SEO pass,” “schema pass,” “make it complete,” “align with Google,” “for AI Overviews,” “for Copilot,” “for ChatGPT,” “rich results,” “best practice,” or any skill/audit recommendation is **not** an unlock.

---

## Closed allowlist — sitewide (`app/layout.tsx`)

**Only these three root nodes** are allowed in the global JSON-LD array:

| `@type` | Role |
|---|---|
| `LegalService` | Firm / chambers |
| `Person` | Named principal, linked to firm `@id` |
| `WebSite` | Site identity; `publisher` → firm `@id` |

**Allowed nested helpers only when they already exist for verified NAP/identity** (do not invent new ones without unlock): `PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, and `@id` references.

**Forbidden in layout (non-exhaustive — if not on the allowlist above, it is forbidden):**

- `FAQPage`, `QAPage`, `Question` / `Answer` as page-level FAQ
- `aggregateRating`, `Review`, `ratingValue`, `reviewCount`, star/testimonial schema of any kind
- `HowTo`, `speakable`, `SpecialAnnouncement`, `VideoObject` padding
- Second / duplicate `LegalService` or `Organization` graph that diverges from `#organization`
- Marketing-only fields: invented `description`, `slogan`, `knowsAbout` stuffing, `OfferCatalog` fluff, fake `priceRange`
- Restoring the scrubbed 4.9/41 rating block

---

## Closed allowlist — page-level (only where the page already uses them)

These page-level types may exist **only** when a page’s **live renderer / `page.tsx` already emits them** for that URL pattern, **and** the conditions below stay true. They are **not** a licence to add the same type to a new page.

| `@type` | Hard conditions |
|---|---|
| `BreadcrumbList` | Trail matches the real nav hierarchy for that URL; labels match visible trail / page titles; no fake levels |
| `Service` | Page is a real practice / sub-practice (or unlocked equivalent); name/url match the page; provider references firm `@id` — do not invent offers/prices in schema unless those prices are visible and unlocked |
| `Article` | Page is a real insight/guide article; headline/dates/author match visible content |
| `FAQPage` | **All** of: (1) a **visible** FAQ block exists on **that** page; (2) every question and answer string matches **character-for-character** (no paraphrase, no trim-for-schema, no “cleaned” wording); (3) FAQ was not invented so schema could exist; (4) if the visible FAQ is removed, **remove the FAQPage node in the same change** |
| `Person` (about/profile) | Only where already used for the about/profile page; no duplicate conflicting Person graphs |
| `ContactPage` / `WebPage` | Only if already present or **explicitly unlocked by name** for that URL |

**Anything else** (`HowTo`, `QAPage` for firm-authored FAQ, `Product`, `Event`, `Course`, `LocalBusiness` duplicate, `Attorney`, ratings, speakable, etc.) → **stop and ask**. Do not ship.

---

## Forbidden rationales (never unlock schema)

Agents have used these. They are **invalid** forever unless the user overrides this document by name:

1. “For Google FAQ rich results” — **dead since 2026-05-07**
2. “For AI Overviews / AI Mode / AEO / GEO / citations”
3. “For Bing Copilot / ChatGPT / Perplexity grounding”
4. “Schema.org says more is better” — more is **not** better when content is hidden, mismatched, or invented
5. “Complete the graph” / “fill recommended properties” / “Rich Results Test warnings”
6. “Every page should have FAQ / HowTo / speakable”
7. “Competitor sites do it”
8. “SEO skill / schema skill / audit said so”
9. “It’s only JSON-LD, copy lock doesn’t apply” — **false**: schema strings that quote page copy are copy; invented FAQ is invented copy
10. “`schema/*.json` files already have it” — those files are **not** live product JSON-LD unless a renderer imports them; they do **not** unlock shipping types into `app/` or `lib/`
11. “Improve / modernise / align with 2026 best practice” without a named `@type` unlock

---

## Required behaviour — every page create or update

Before writing **any** JSON-LD / schema / `@type` / `application/ld+json` change:

1. **Ask in the work (not silently):** Does this page need **any** schema change at all? If no → leave schema alone.
2. **Grep** live emitters (`app/layout.tsx`, `lib/render-*.ts`, relevant `app/**/page.tsx`). Do not treat `schema/*.json` as live SoT.
3. **Allowlist check:** Is every `@type` you would touch on the closed allowlists above? If no → **stop**. Name the type and ask.
4. **Visible match:** Every claim in schema must appear on the page (or be verified NAP/identity already approved). FAQ Q/A = character-for-character.
5. **No orphans:** No FAQPage without visible FAQ. No ratings without verified public source **and** explicit unlock naming `aggregateRating` / `Review`.
6. **No duplicates:** Do not paste a second divergent firm node; reference `https://astonslaw.com/#organization` (and `#principal` / `#website` as already used).
7. **Stable `@id`s:** Keep existing `@id` IRIs unless the user unlocks a rename. Host must match the live canonical (`https://astonslaw.com`).
8. **Tandem only:** Smallest diff. Do not “while I’m here” expand properties, rewrite descriptions, or unify all pages onto a new schema template.
9. **Vendor currency:** If arguing a Google/Bing/schema.org change, check the **session-date** changelog / “last updated” stamp. Do not cite pre-May-2026 FAQ rich-result guidance as current.

If any step fails → **stop and say what is missing**. Do not ship a partial or “temporary” schema invent.

---

## Maintain vs invent

| Action | Allowed without new unlock? |
|---|---|
| Keep existing page FAQPage **in sync** when visible FAQ text is **user-unlocked** copy change | Yes — strings must stay character-for-character; sync is mandatory |
| Remove FAQPage because visible FAQ was removed | Yes — required |
| Add FAQPage to a page that never had it | **No** — unlock must name `FAQPage` and the page |
| Add BreadcrumbList / Service / Article to a page pattern that never had it | **No** — unlock must name the `@type` and page |
| Add new properties on `LegalService` / `Person` / `WebSite` in layout | **No** — unlock must name the property |
| Restore ratings / orphan FAQ / OfferCatalog fluff | **Never** without unlock naming that type/field |

---

## Disclosure — no silent schema edits

If the user unlocks a schema change, the agent **must state in the chat reply**:

- file path(s)
- `@type`(s) added, removed, or altered
- for FAQ: confirmation of character-for-character visible match (or that FAQPage was removed with the visible block)

Committing schema under the user’s git identity without that disclosure is a rule break.

---

## Quality gate (mandatory before ship — not optional)

- [ ] Every `@type` is on the closed allowlist **or** explicitly unlocked by name in this session  
- [ ] Every quoted string matches visible content (FAQ = character-for-character)  
- [ ] No `aggregateRating` / `Review` / star fields  
- [ ] No HowTo / speakable / AI-padding nodes  
- [ ] No FAQPage in `app/layout.tsx`  
- [ ] No divergent duplicate org graph  
- [ ] Existing `@id`s preserved unless unlock says otherwise  
- [ ] `schema/*.json` was not used as a fake unlock  
- [ ] Chat disclosure written if anything schema-related changed  

Fail any box → revert the schema part and report.

---

## Relationship to other locks

This rule sits **alongside** and does **not** cancel:

- Copy read-only (schema may not invent or paraphrase page copy)
- SERP lock (schema tasks may not touch `title` / `metaTitle` / `metaDescription`)
- No lazy page formulae / page-hero IA (do not invent FAQ blocks so schema can exist)
- Research-currency (vendor docs as of session date)
- OOP UI / tandem diffs

**Conflict rule:** If a skill, audit, prior chat plan, SEO agent, or “efficiency” conflicts with this document → **this document wins** unless the user explicitly prefers the other plan **and** names the schema exception.

---

## Unlock format (only valid form)

The user must state something equivalent to:

- the exact `@type` (e.g. `FAQPage`, `HowTo`, `aggregateRating`)
- the page or file scope
- approval to add / remove / change it

Examples that **do not** unlock:

- “Do a schema pass”
- “Optimise for AI search”
- “Fix rich results”
- “Follow the research findings”
- “Make schema complete”
- “Update schema for 2026”

Findings and research files are evidence for **decisions the user makes**. They are not self-executing unlocks.
