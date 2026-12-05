# class HomeTrustBand

Homepage trust section above “Offences covered”. Unlocked 2026-12-03.

```
class HomeTrustBand {
    shell   = "bg-white"
    inner   = "home-trust-band max-w-wide mx-auto px-6 py-16 md:py-20"  // Body.wrapper — same on every page
    grid    = ".home-trust-band__grid"  // 1 col mobile; 1fr 1fr (≥768) = 50/50; gap 1rem 1.5rem
    left    = <h2 text-3xl md:text-4xl font-semibold tracking-tight2> "Why Trust Us"
    right   = body paras mt-4|mt-3 text-navy-700 leading-relaxed
    rule    = ".bg-white + .bg-white::before in preview-styles.css"  // content-width hairline; no inline duplicate
    links   = text-navy-950 underline (Body link recipe)
    copy    = content/sections/home.html (read-only; user unlock only)
}
```

- White surface. Same **1280px** + **`py-16 md:py-20`** as every other Body section — do not invent tighter padding.
- Desktop: **50/50** title | body. Mobile: stacked.
- Separator before next white band: shared `.bg-white + .bg-white::before` rule (1px `border-grey-300`).
- Internal links (user): Ghulam Humayun → `/about`; legal aid → `/legal-aid`.
