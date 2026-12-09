# How to write schema — multi-source research

**Researched:** 2026-12-09  
**Method:** Primary docs fetched/checked live (Google, Bing/Microsoft, schema.org, Yandex, W3C, OpenAI). Secondary only where labelled. Not training-data alone.

**Binding product rule (this file does not unlock shipping):** [`.project/SCHEMA-LOCK.md`](../SCHEMA-LOCK.md) + `.cursor/rules/schema-minimal.mdc`.

Earlier Google-only pass is superseded by this file.

---

## Source register (trust tiers)

### Tier A — vocabulary & wire format (how to *write* markup correctly)

| Source | URL | What it authorises |
|---|---|---|
| **schema.org Getting Started** | https://schema.org/docs/gs.html | Shared vocabulary for Google, Microsoft, Yandex, Yahoo; use types/properties; **mark visible content**; more specific types inherit parents; avoid hidden text |
| **schema.org LegalService** | https://schema.org/LegalService | Law-firm type under LocalBusiness; provider of Service(s); Attorney deprecated → LegalService |
| **schema.org Validator** | https://validator.schema.org/ | Syntax / extracted graph check (Google-hosted SDTT successor) |
| **W3C JSON-LD 1.1** | https://www.w3.org/TR/json-ld11/ | Normative: `@context`, `@id`, node references |
| **W3C JSON-LD Best Practices** | https://w3c.github.io/json-ld-bp/ | Advisory: map to well-known IDs; **give objects unique identifiers**; things-not-strings; relate via properties |
| **W3C Cool URIs / Linked Data BP** | https://www.w3.org/TR/cooluris/ , https://www.w3.org/TR/ld-bp/ | Stable HTTP URIs as identifiers |

### Tier A — search engines & AI platforms (how consumers *use* markup)

| Source | URL | Stamp / note |
|---|---|---|
| **Google — General SD guidelines** | https://developers.google.com/search/docs/appearance/structured-data/sd-policies | **Last updated 2026-07-10 UTC** |
| **Google — Local business** | …/local-business | **Updated 2026-09-08** — required `name` + `address` |
| **Google — Organization** | …/organization | **Updated 2026-09-08** — home/about placement; most specific subtype |
| **Google — Article / Breadcrumb / QAPage** | Search Central feature docs | Breadcrumb & QAPage **updated 2026-09-08** |
| **Google — AI optimization guide** | …/fundamentals/ai-optimization-guide | **Updated 2026-12-02** — structured data **not required** for generative AI features; no special schema |
| **Google changelog** | https://developers.google.com/search/updates | FAQ rich results end **2026-05-07**; docs removed **2026-06-17** |
| **Bing — Marking up with structured data** | https://www2.bing.com/webmasters/help/marking-up-your-site-with-structured-data-3a93e731 | Schema.org (JSON-LD / Microdata / RDFa / Microformats) + Open Graph; **no format preference** |
| **Bing Webmaster Guidelines** | https://www2.bing.com/webmasters/help/Webmaster-Guidelines-30fba23a | Covers Bing + **Copilot + grounding**; §14 structured data; abuse = misleading SD |
| **Yandex — Schema.org intro / FAQ** | https://yandex.com/support/webmaster/en/schema-org/… | Recommends Schema.org; not all types supported; validator; no format preference vs microformats |
| **OpenAI — Crawlers** | https://developers.openai.com/api/docs/bots | Search eligibility = **OAI-SearchBot** access — **no Schema.org requirement** for ChatGPT search |
| **OpenAI — Product feeds** | https://developers.openai.com/commerce/… | Shopping uses **feeds / product metadata**, not generic page FAQ schema |

### Tier B — secondary (use only to locate Tier A; do not treat as law)

| Source | Role |
|---|---|
| Search Engine Land 2026-05-08 | Reports Google FAQ rich-result shutdown |
| Independent AI-search writeups (e.g. surveys of vendor docs) | Useful to *find* primary URLs; claims of “schema = citations” rejected unless vendor-stated |

**Not used as authorities:** random SEO blogs promising “schema ranking boosts,” invented GEO recipes, skills that invent FAQ for CTR.

---

## Consensus across trustworthy sources

These rules appear in **schema.org + Google + Bing (+ Yandex spirit)** with no conflict:

1. **Vocabulary = schema.org** (data-vocabulary is obsolete for modern search).
2. **Formats:** JSON-LD, Microdata, RDFa (Bing also Microformats / Open Graph). Google *recommends* JSON-LD; Bing *does not prefer* a format.
3. **Visible content only** — schema.org gs: “mark up only the content that is visible”; Google quality guidelines; Bing §14 + “Misleading Structured Data” abuse.
4. **Accurate types** — most specific applicable type (schema.org inheritance; Google specificity; Bing validation fails on wrong datatypes).
5. **Enough properties for the scenario** — Bing ignores incomplete annotations (person without name, event without date); Google requires feature-specific required fields for *rich-result eligibility*.
6. **No guarantee** of rich snippets / grounding / citations from markup alone (Google + Bing explicit).
7. **Stable entity IDs** — W3C: `@id` IRIs; define once, reference many (Google multi-item `@id` tip agrees).

---

## Engine-by-engine: what markup is *for*

| Consumer | Role of schema | What they say *not* to do |
|---|---|---|
| **schema.org / W3C** | Shared graph language; correct IRIs & types | Hidden text; unstable IDs |
| **Google Search** | Eligibility for documented rich results; help understanding | Fake reviews; mismatch; FAQPage for SERP chrome after **2026-05-07** |
| **Google AI Overviews / AI Mode** | **Not required**; no special schema (**doc updated 2026-12-02**) | llms.txt / special AI markup for Google |
| **Bing + Copilot** | May support clearer **grounding**; visual snippets when valid | Misleading SD; expect citations from markup alone |
| **Yandex** | Snippets for **supported** types after validation/moderation | Assume all schema.org types are supported |
| **ChatGPT search** | Crawl access (`OAI-SearchBot`); shopping = feeds | Claiming Schema.org gets you cited (no OpenAI doc) |

---

## How to write schema (practical method)

### A. Choose the vocabulary item from the page job

| Page job | Prefer | Evidence |
|---|---|---|
| Barristers’ practice / chambers | `LegalService` | schema.org LegalService; Google LocalBusiness subtype guidance |
| Named barrister | `Person` linked to firm `@id` | schema.org Person; Google author/Person practices |
| Site identity | `WebSite` (+ publisher → org) | Google site-names / Organization pattern |
| Deep hierarchy | `BreadcrumbList` | Google breadcrumb docs; Bing breadcrumbs scenario |
| Explainer / insight / guide | `Article` (or BlogPosting) | Google Article |
| Contact URL | `ContactPage` | schema.org; page purpose |
| Fee schedule with published numbers | `Service` + `Offer` / `PriceSpecification` | Visible prices; Bing products/offers scenario; BSB transparency is a *content* reason |
| Firm FAQ block | Optional `FAQPage` **only if visible & exact** | Visible-match rule (all engines); **not** for Google FAQ rich results after May 2026 |
| User forum Q&A | `QAPage` | Google QAPage: site-authored FAQ = **invalid** |

### B. Wire the graph (W3C + multi-engine)

1. `@context`: `https://schema.org`
2. Every lasting entity gets a stable `@id` (e.g. `https://astonslaw.com/#organization`, `#principal`, page `#service`)
3. Cross-link with `{ "@id": "…" }` — don’t paste divergent copies of the firm on every page
4. Prefer **things** (typed nodes) over bare strings for people/orgs/places when you can
5. Canonical host/path must match the live site (www vs non-www)

### C. Quality gate before shipping

- [ ] Every claim appears on the page (or is verified NAP/identity)
- [ ] Types are the most specific true types
- [ ] Offers/prices/FAQs match character-for-character where quoted
- [ ] Validate: schema.org validator + Google Rich Results Test + Bing URL Inspection Markup card
- [ ] No AggregateRating unless real third-party review data and feature rules allow
- [ ] No HowTo / speakable / padding “for AI”
- [ ] Re-check Google + Bing changelogs (FAQ 2026 proves soft research fails)

---

## FAQ / AI myths — corrected with dates

| Claim | Verdict | Evidence |
|---|---|---|
| FAQPage for Google FAQ rich results | **Dead** from **2026-05-07** | Google Search updates May–June 2026 |
| FAQPage required for AI Overviews | **False** | Google AI optimization guide **2026-12-02** |
| Schema required for ChatGPT search | **False** | OpenAI crawler docs — bot access, not schema |
| Schema guarantees Bing Copilot citations | **False** | Bing Guidelines §14: “may support… does not guarantee” |
| More schema types = better | **False** | schema.org: more is better **except** hidden text; Google: fewer accurate props > many bad ones |
| Site-written FAQ → QAPage | **False** | Google QAPage content guidelines |

---

## Implications for Astons (research only — no auto-ship)

| Live practice | Multi-source verdict |
|---|---|
| `LegalService` + `Person` + `WebSite` with stable `@id`s | Strong alignment (schema.org + W3C + LocalBusiness/Org) |
| Visible-only FAQ / no fake ratings | Required by schema.org + Google + Bing |
| Breadcrumbs + Article + Service on matching pages | Supported where page purpose matches |
| FAQPage retained for “AI citation” | **Weak** — no Tier A vendor promises FAQPage → citations; Google FAQ SERP feature gone; Bing wants accurate markup + clear HTML, not FAQ stuffing |
| Sitewide org on every page | Allowed if single source of truth; Google says org on home/about is enough |
| Open Graph | Separate from JSON-LD; Bing may use for limited display — don’t confuse with schema.org Service graph |

**Decision still yours:** keep lean FAQPage where FAQs are real UX, or strip FAQ JSON-LD now that Google’s FAQ appearance is gone — either is defensible; inventing more FAQ schema is not.

---

## Anti-laziness

- Did not stop at Google.
- Did not treat SEO blogs as primary.
- FAQ conclusion updated for **2026-05-07**, not 2023 restriction language.
- AI engines: documented **access** and **visible HTML** beat undocumented “add FAQ schema for citations.”
