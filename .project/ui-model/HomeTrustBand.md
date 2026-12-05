# class HomeTrustBand

White 50/50 title | body band. Home: “Who We Are” (unlocked 2026-12-03). Practice-areas hub: “Cases We Handle” (unlocked 2026-12-05) — same class strings, no parallel skin.

```
class HomeTrustBand {
    shell   = "bg-white"
    inner   = "home-trust-band max-w-wide mx-auto px-6 py-16 md:py-20"  // Body.wrapper — same on every page
    grid    = ".home-trust-band__grid"  // 1 col mobile; 1fr 1fr (≥768) = 50/50 — home + all practice-areas hub sections
    left    = <h2 text-3xl md:text-4xl font-semibold tracking-tight2>  // Cases We Handle + PA index parents (Body.sectionHeading)
    right   = body paras; lead uses .home-trust-band__lead; PA index = .pa-index-children
    measure?= ".home-trust-band__lead--measure"  // optional; Cases We Handle ≤75 chars/line (= 34.5rem, not CSS 75ch)
    parentG = ".pa-index-parent__grid"  // gap 2rem mobile / 2.5rem column desktop before subsections
    child   = "a.pa-index-child.block.group"  // full-row hit; H4 + #i-arrow-right after name; + sibling = right-column hairline only
    paras   = mt-3 text-navy-700 leading-relaxed; lead para uses .home-trust-band__lead
    rule    = ".bg-white + .bg-white::before in preview-styles.css"  // content-width hairline under each parent section
    links   = text-navy-950 underline (Body link recipe)
    source  = content/sections/home.html; content/sections/practice-areas.html; lib/render-practice-area.ts (read-only; user unlock only)
}
```

- White surface. Same **1280px** + **`py-16 md:py-20`** as every other Body section — do not invent tighter padding.
- Desktop: **50/50** title | body on home and every practice-areas hub section. Mobile: stacked (title then body).
- Cases We Handle lead: optional **`--measure`** → **≤75 characters/line** via `34.5rem`.
- Parent separator: each PA index parent is its own `.bg-white` section → shared `.bg-white + .bg-white::before` (full content width).
- Child separator: `.pa-index-child + .pa-index-child` border — **only as wide as the right column**.
- PA hub list: **omit** Criminal Defence. **Test (2026-12-05):** Cases We Handle (H2 + lead stacked left) | police red card (PracticeAside chrome, right) in one 50/50 row — undo if rejected. Red card eyebrow = `.pa-index-police-pill` white pill, copy “Available 24 hours”. Mobile: Cases We Handle then red card; gap **2rem**; CTAs = **Call Now** (`btn-inverse-emergency md:hidden`) then **Learn more** (`btn-on-dark`); `.pa-index-intro + .bg-white::before` suppressed. Desktop: Cases We Handle | red card; **Call 07922 247 999 for immediate support** (`btn-inverse-emergency hidden md:inline-flex`) then Learn more; hairline under intro kept.
- Home internal links (user): Ghulam Humayun → `/about`; legal aid → `/legal-aid`.
