# class Hero extends Header

**Superseded on sub-pages 2026-12-24 (sitewide phase 2):** every `.hero--lead` takes the homepage hero
layout: white, location label above a Fraunces 500 H1, the existing short line, then
`.hero-act` (Call `btn-lg btn-primary` + email square `btn-icon-square`, ≥1024 only). The BSB line moved
to `HeroTrustBand` (Mahfuz: "Drop it"). Centred <1024; left on the 1280px body column ≥1024. Charm bar removed
(`LeadHeroCharmStack` = fold wrapper only). Markup: `lib/lead-hero-actions.ts` (HTML, via
`patchLeadHeroHtml`) and `components/sections/LeadHeroActions.tsx` (TSX). Old Book/WhatsApp text links are no longer rendered. Photo: the homepage Thames image (`.hero-photo`,
`leadHeroPhotoHtml()` / `<LeadHeroPhoto/>`), right 50% with a left fade ≥1024, below the text on phones
(Mahfuz, 2026-12-24: without it the pages "look broken"). Under it, `HeroTrustBand` (grey-100, three
existing facts: BSB / 24/7 police station / 4.9 Google Reviews; white-circle icons, hairline-divided thirds
≥1024, rows below) gives the photo a floor, like Home's reviews
band (Mahfuz: without it pages "look like they're floating"). Research: `.project/sitewide-design-2026-12-24/findings.md`.


Light lead hero (white content | photo media) for conversion/content pages — same design language as HomeHero.

```
class Hero extends Header {
    classes = "hero hero--image hero--lead" (+ "hero--page" on non-home)
    layout  = centred content @ ≥1024 on --color-bg-hero-lead; no media; nav+hero+charm = 100vh

    // content (.hero__panel--content) — white; light type (text-navy-950 / text-navy-700)
    h1       = <h1 fluid-h1 font-semibold tracking-tight2 text-navy-950>
    copy?    = <p mt-6 fluid-lead text-navy-700 max-w-prose>
               // Violent Crimes (parent + all subs): <!-- data-bind="hero-lead" --> via heroLeadHtml
    ctaRow   = .btn-row.hero-cta-stack
               desktop ≥1024: { Book btn-primary, .hero-cta-or-call "Or call [number] to speak now" }
               mobile ≤1023 (home):  { .hero-cta-call.hero-cta--mobile-call (tel:, “Call Now” + chip), .hero-cta-book-text (“Or book a free consultation…” text link) }
    // Trust is NOT in the left column — .home-charm-bar under hero (BSB | Google | ticker)

    // media (.hero__panel--media) — real <img> in DOM; hidden all breakpoints (display:none)
    //   sitewide: hero-home-london.avif (Tower 42 / Gherkin crop); alt from lib/hero-media.ts
    //   Home H1 = brand (large); eyebrow = .hero-eyebrow <p> (sitewide home; visible mobile + desktop)

    // Sitewide message modal = HeroMessageDock (layout) via [data-open-home-message]
    // Charm ticker = getCharmSlidesForPath(pathname); CRO default if no page-relevant slides

    // Sitewide urgency — every .hero--lead (HeroUrgencyBanner / WithCharmBar inject)
    urgencyBanner = .hero-urgency-banner — leadSupportDesktop / leadSupportMobile (lib/home-hero.ts)

    // OVERRIDE — home only
    Home.classes     = hero--lead (+ data-home-hero); sticky bar sitewide <768; home FABs hidden <768
    Home.height      = min-height calc(80vh - 72px) @≥1024
    Home.primaryCTA  = "Book a Consultation"
    Home.mobileCTA   = Call Now (tel:, .hero-cta--mobile-call) + “Or book a free consultation for a time that suits you.” text link

    // Non-home
    Page.classes     = hero--lead hero--page
    Page.height      = min-height calc(80vh - 72px) @≥1024 (same as home)
    Page.primaryCTA  = keep each page’s existing Book label (e.g. "Book a Free Consultation")
    Page.sticky      = mobile stacked bubbles bottom-centre, always (⋮ then Call now → contact sheet)

    // Legal/utility (ex-ArticleHeader): breadcrumb stays in white panel above H1
}
```

## Content distribution (user spec 2026-06-16) — ≥1024px, the two-column band only
`.hero-split-left` is a flex column, `justify-content: flex-start`, `padding: 3rem` (all sides):
- **h1** sits 3rem from the top (`.hero-split-left > h1 { margin-top: 0 }`).
- **copy** sits 1rem below the h1 (`.hero-split-left .fluid-lead { margin-top: 1rem }`).
- **CTA block** is pinned 3rem from the bottom (`.hero-split-left .btn-row { margin-top: auto }`).

Band height is a floor: `.hero-split { min-height: 500px }`. Long guide H1s grow past it at 1024–1200px;
nothing overflows. Mobile/tablet (<1024px): single column, content-height, normal stacked spacing — the
distribution is NOT applied (auto margins would collapse with no free height).

## Mobile CTA emphasis (user spec 2026-06-16) — phone only (<640px)
On phones, **Call is the primary action**. For heroes whose `.btn-row` holds a Book (`.btn-inverse`) +
Call (`.btn-on-dark`) pair, a `:has()`-guarded rule reverses the stack (Call on top) and swaps the fills
(Call solid white = primary, Book ghost = secondary). Desktop is unchanged (Book primary-left, Call
ghost-right). **police-station is auto-excluded** — its hero pair is Call (`.btn-primary`) + WhatsApp
(`.btn-on-dark`), with no `.btn-inverse`, and Call is already its prominent first CTA.

## No button icons (2026-06-16)
Hero CTAs are text-only. Inline channel icons were removed from every contact button site-wide; icons
remain ONLY in the mobile charm/sticky bar and the desktop FAB.

**Lead primary CTAs:** Desktop book — `.hero-cta--with-chip` (inline-flex; asymmetric label inset). Mobile in-hero call — `.hero-cta--mobile-call` (flex + `::before` chip track; label centred on full button). **Scroll pill** — `#mobileHeroCallPill.mobile-hero-call-pill` text only (no icon). Chip (`#i-arrow-right`) is in-hero CTAs only.
No other hero CTA gets an icon.

## Per-page notes
- **home**: HomeHero TSX — media | light content panel (centre-aligned); .hero-eyebrow + H1 brand fluid-h1 + leads; Desktop Book +
  “Or call” line; mobile Call Now (red) + book text link; More + Call FABs after hero image (WhatsApp inside More). Desktop FAB: WhatsApp | More. No form. Sticky bar hidden on home.
- **insights hub** (TSX): h1 "Legal Insights"; NO copy line (h1 + CTA + BSB only).
- **insights article** (TSX): h1 = article title; copy = article description.
- **pa-detail / sub**: h1 is data-bound; NO copy line.

## CSS (app/preview-styles.css)
- `.hero-split` @≥1024px: `grid-template-columns: 1fr 1fr; min-height: 500px`.
- `.hero-split-left` base: flex column, `justify-content: center`, padding `3.5rem 1.5rem 3rem`
  (mobile) / `5rem 3rem 4rem` (≥768px).
- `.hero-split-left` @≥1024px: `justify-content: flex-start; padding: 3rem` + the distribution child rules.
- Mobile CTA flip lives in a `@media (max-width: 639px)` block (the `:has()` rules above).

## Sitewide chrome (2026-12-05)
- HTML heroes: `lib/lead-hero-chrome.ts` via `readSection()` — media panel + `LeadHeroCtas` stack.
- TSX heroes: `LeadHeroCtas` + `LeadHeroMediaPanel` (same as HomeHero).
- **Alignment + CTAs:** every `.hero--lead` uses the same centred copy column, fluid-h1 scale, and CTA stack behaviour as home (mobile Call + book line; desktop Book + “Or call”) — see `preview-styles.css` `.hero--lead .hero__panel-inner` / `.hero-cta-stack`.

## Mobile fold layout (2026-12-05) — ≤1023 only
- `LeadHeroCharmStack` mounts `.hero-lead-fold` → **`.hero-lead-fold__hero`** (always) → logos.
- Home / insights: `__hero` wraps `<section.hero--lead>` directly.
- HTML pages (`WithCharmBar`): child is **`.hero-lead-fold__html`** (flex column that fills `__hero`; not `display: contents` — contents left heroes short).
- Some HTML (pa-detail, guides, police-station) leaves an **`<article>`** as `__html`’s only child (charm marker inside the article). That article flex-fills too.
- `__hero` / `__html` fill under urgency / above logos; `.hero__panel--content` centres words + CTA (`justify-content: safe center`).
- **Do not** use `:not()` / “any fold child” selectors — that is what left PA pages with a pale empty band.

## Renderer note (pa-detail)
`render-practice-area.ts` still calls `setVal('kicker')`, but the kicker markup (the old hero eyebrow)
is gone, so it's a harmless no-op — remove once confirmed.
