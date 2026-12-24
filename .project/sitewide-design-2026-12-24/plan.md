# Sitewide rollout of the homepage design direction (started 2026-12-24)

Mahfuz: "Let's push the design direction of the homepage across the whole site."
Source of the direction: the homepage as built in `components/home/HomePage.tsx` + `app/home-page.css`
(change log: `../homepage-rebuild-2026-12-24/README.md`).

## Rules that govern this work
- Copy is read-only. No heading, lead, label, meta or alt text changes. Layout and skin only.
- OOP: change the shared classes (Hero, Card, Aside, FinalStrip, Button) once, so every page picks it up.
  `lib/styleguide-spec.ts` + `/styleguide` + `.project/ui-model/*.md` updated with each change.
- Tandem: no refactor of page content HTML beyond what a skin change needs.
- Nothing to `main` until build + type-check + browser check pass. No commit/push without Mahfuz's go-ahead.

## What "the homepage direction" means (to carry across)
1. Type: Fraunces 500 for H1/H2 only; IBM Plex Sans for everything else (card titles, H3, labels).
   Scale: H1 36px phone, 40-52px desktop; H2 30px phone, 40px desktop; H3 Plex 600 20px.
2. White page. Grouping by soft panels (navy 4% tint, 12px corners, no border) and spacing.
   No grey bordered boxes, no black rules.
3. Tags: white rounded rectangles (6px) inside panels, 44px tap height on phones.
4. Hero: white, left-aligned, H1 + short line + Call + email square + "Regulated by the Bar Standards Board".
5. Dark emphasis surgical: one footer-navy (#232536) band per page at most.
6. Contact: "Speak to someone today" pattern (Call / WhatsApp / Book + form in a soft panel).
7. Chrome (already sitewide): phone bottom bar Call Now | Book | WhatsApp; email square left of Book in nav.

## Current sub-page state (seen 2026-12-24 on /practice-areas/violent-crimes)
- Hero centred on pale blue, location pill, text links for Book / WhatsApp; charm bar under it
  (yellow BSB tile, Google 4.9 tile, ticker).
- Body cards: off-white with grey border, Fraunces card titles. Asides: bordered boxes, red police callout.
- H2 36px Fraunces.

## Phases (each: restore point → change → build/type-check → browser check 375 / 768 / 1280 → log)
1. Foundations: heading scale + weights, Card → soft panel, Aside → soft panel, tags → 6px.
   One stylesheet pass on shared classes. Pages touched: all.
2. Hero: sub-page heroes to the home hero layout (decisions below).
3. Contact strip: FinalStrip → "Speak to someone today" layout.
4. Template sweep: practice areas (3 levels), static pages, legal aid + indicator, guides,
   insights/updates articles, 404. Fix anything the shared change breaks.
5. Styleguide + ui-model docs final pass; production build; hand back for commit decision.

## Open decisions (Mahfuz)
- Sub-page hero image.
- Charm bar (BSB / Google / ticker) under sub-page heroes.
- Where the work lives (branch or main working tree).

## Decisions (Mahfuz, 2026-12-24)
- Charm bar under sub-page heroes: remove, like Home.
- Work stays on main, uncommitted; restore points in .project.
- Hero image: research first (SEO + CRO, images or not) → `findings.md`.

## Progress
- 2026-12-24 Phase 1 done (uncommitted): block at end of `app/preview-styles.css`.
  H1/H2 Fraunces 500; H3–H6 Plex; section H2 30px <1024 / 40px ≥1024, LH 1.05; article body H2 weight 500
  (size kept 30/36). Card + Aside chrome → soft panel 12px; dark cards 12px; `.pa-index-police-pill` 6px.
  Checked: violent-crimes, /practice-areas, an insight, /contact at 375 / 768 / 1024 / 1280.
  Found + fixed: nav email square overflowed 768–1023 by ~50px → now ≥1024 only.
  Not in scope: `bg-offwhite pl-5 … max-w-prose` callouts and `border-y` band (not Card recipe); hero (phase 2).
- 2026-12-24 Phase 2 done (uncommitted). Restore: `restore/before-phase2.tgz`.
  Sub-page heroes = homepage layout, no photo: `lib/lead-hero-actions.ts` (HTML via `patchLeadHeroHtml`),
  `components/sections/LeadHeroActions.tsx` (insights hub, articles, updates). Charm bar removed in
  `LeadHeroCharmStack`. Updates no longer pass the courtroom background (schema image untouched).
  Hero CSS = phase 2 block, end of `app/preview-styles.css`; column 1280px to match the body.
  Old hero Book / WhatsApp text links no longer render (Book is in the nav; WhatsApp in FAB / bottom bar / contact section).
- 2026-12-24 Phase 3 done. `components/sections/SiteFinalContact.tsx` replaces the dark strip on 16 pages
  (static HTML untouched; `HtmlWithFinal` + `lib/final-strip.ts` swap it at render; insights TSX direct).
  `HomeCallback` takes `placement` (default `home_callback`); sub-pages send `{page}_final_strip_callback`.
- 2026-12-24 Phase 4 sweep: 60 sitemap URLs + contact, eligibility, 404, complaints, privacy, terms:
  all 200, one hero each with new actions, no photo / charm / strip, ≤1 contact section.
  No horizontal overflow at 375 and 768 on 63 pages. Fixed in sweep: eligibility bottom strip (bypassed
  WithCharmBar), indicator tool alignment. Production build OK (67 pages); prod HTML has no old strip.
  Side effect: `/home-before` (local comparison page) also lost its charm bar (shared component).
  Not changed: insights hub tile titles are h2 → stay Fraunces; indicator accordion keeps its own borders.
- Phase 5 (styleguide/docs final pass) partly done alongside: spec Hero, FinalStrip, Card, type ladder,
  header; ui-model Card/Hero/FinalStrip. Remaining: /styleguide demo panels still show legacy strip/hero.
- 2026-12-24 Phase 2b: Mahfuz: "The other pages have no hero image, they look broken." Sub-page heroes now
  carry the homepage Thames photo (`leadHeroPhotoHtml` / `LeadHeroPhoto`, `.hero-photo`; phase 2b CSS block).
  Text column 44% ≥1024; hero min-height min(100svh − 7.5rem, 40rem). Findings updated (decision overrides
  the no-photo recommendation).
- 2026-12-24 Phase 2c: Mahfuz: "Without the grey review bar, all pages look like they're floating." Added
  `HeroTrustBand` (grey-100) under every sub-page hero via `LeadHeroCharmStack`: Regulated by the Bar
  Standards Board · Available 24/7 for police station support · 4.9 Google Reviews (all existing strings).
  Open: the BSB line now shows twice (hero + band).
- 2026-12-24 Phase 2d: BSB line dropped from sub-page hero actions (Mahfuz: "Drop it"); it lives in the band.
  Band redesigned (Mahfuz: "at present it's just bolted on"): white-circle icons (check / phone / Google G),
  label, nudging arrow; thirds with hairline dividers ≥1024, 64px rows with dividers below 1024.
- 2026-12-24 Consistency pass (Mahfuz: "the round red box has different corners than the grey. Etc."). Scanned
  surfaces + headings on 20 templates. Fixed: red boxes 4→12px; dark cards navy-950 → footer navy (one dark
  navy); callout blockquotes (border-l navy rule, article grey rule) → soft panels; legal aid indicator
  questions white+grey border 6px → soft panel 12px (header on tint); 18 small h2 card titles Fraunces → Plex 600.
  Deliberate, kept: buttons 4px (same as Home); article body H2 36px (reading size); hairline list dividers;
  pale-red urgent panel (Home only). Restore: `restore/before-consistency.tgz`.
- 2026-12-24 Violent Crimes "also covered" list LIVE locally (Mahfuz: "Add as drafted"): 14 offences in
  `lib/practice-areas.ts` `alsoCovered`, rendered by `subPageGridHtml` as `.pa-also` 6px tags in a soft panel
  under the grid, no heading (no new copy). Other parents need the client's confirmation before adding.
- 2026-12-24 Offence lists on all 7 offence parents (see offence-list-findings.md). `subPageGridHtml` now
  renders a list-only section when a parent has no sub-pages.
- 2026-12-24 Christmas: the earlier banner replacement was WRONG (Mahfuz wanted it in addition) and is reverted.
  Now: (1) `#policeBanner` text = Mahfuz's exact "[phone icon] 24/7 Police Station Representation. Call 07922 247 999"
  (desktop + mobile; was "Available 24/7 for police station support — Call 07922 247 999 now" / "Press for 24/7
  police station representation"). (2) `components/site/HolidayNotice.tsx` card under the nav, over the hero top
  (zero-height anchor, no layout shift): heading "Christmas and New Year's hours" (his text, spelling corrected),
  body draft A, red 10s bar along the bottom then auto-close, paused on hover/focus, X close, closed for the visit
  (sessionStorage), stops after 2 Jan 2027. Reduced motion: no bar, no auto-close. Copy: `lib/holiday-notice.ts`.
