# Homepage rebuild, 2026-12-24 (local, uncommitted, awaiting Mahfuz)

New page: `/`. Previous page for comparison: `/home-before` (local only, 404 in production; delete before launch).

Switch versions from the repo root (each switch saves what was there first):
- `.project/homepage-rebuild-2026-12-24/restore.sh before` - before Claude's edits on 24 Dec, including Mahfuz's uncommitted form work
- `.project/homepage-rebuild-2026-12-24/restore.sh live` - as committed at bab242e
- `.project/homepage-rebuild-2026-12-24/restore.sh new` - the rebuild, Old Bailey version (current)
- `.project/homepage-rebuild-2026-12-24/restore.sh accordions` - the rebuild with the six accordions in section 2
- `.project/homepage-rebuild-2026-12-24/restore.sh star` - the first rebuild, with the large logo star

Evidence: `../distress-buyer-research-2026-12-24/findings.md`.
Mahfuz unlocked the "never invent" and "smallest change" rules for this homepage only.
All wording is existing site copy, moved; sources noted in `lib/home-page.ts`.
Large headings on Home use tighter lines than the sitewide 140% rule (4 Dec).
Not done: real reviews (need exact text), real form delivery test.
The earlier declutter was undone and is replaced by this.

## Design direction (from Mahfuz's Azzah and Salah work, 2026-12-24)
- The client's own subject carries the hero: his crop and grade of the Old Bailey. Its sky is the hero background.
- Modest headings close in size to the text; one column line; faint separators; one continuous page.
- Removed as AI-looking: giant star, two-tone oversized headline, 1-2-3 numerals, coloured bands, navy slab, balanced line breaks.
- Kept from Astons, not copied from the other brands: Fraunces, IBM Plex Sans, navy, square-cornered buttons.
- Photo is CC BY-SA 4.0 and needs its attribution button.

## Sharper photo and trust, 2026-12-24
- Photo re-made from the 3258 x 4346 original by Acabashi (Wikimedia Commons, CC BY-SA 4.0), matched to Mahfuz's crop and grade: `hero-old-bailey-1800.webp` (298 KB) and `-960.webp` (104 KB). The old `hero-old-bailey.webp` stays for other pages.
- "Regulated by the Bar Standards Board" and "4.9 Google Reviews" moved beside the Call button, larger and bolder. Same words.
- `restore.sh soft` returns to the version before this.

## New order built, 2026-12-24 (approved by Mahfuz, local only)
Hero, Who We Are with reviews, Offences covered, How instruction works, Is the first call free?, call-back form. Evidence: `visitor-research.md`.
Accordions removed; their labels are an optional choice in the form. Custody advice and the first-24-hours guide link moved to How instruction works, with the Direct Access lines.
Reviews live in `lib/home-page.ts` (`reviews`). One short Google excerpt is in; two more need text pasted by Mahfuz.
Desktop layouts varied after Mahfuz's note that heading-left, content-right was too repeated: only How instruction works and the call-back section keep it. Phone layout unchanged.
Fee figures removed from Home at Mahfuz's request (overkill); the free first call answer and the Fees link stay. Fees page unchanged.
Reviews row (Mahfuz, 2026-12-24): three across on desktop, one on phones, moves by one every 5 seconds, pause button, still for reduced motion. Gaps named in lib/home-page.ts show in local development only; replace with his pasted text. With one real review it stays still.
Order changed by Mahfuz: hero, reviews, offences, the 20 years statement (no heading, second paragraph removed), How instruction works, first call free, call-back form.
First call free section replaced by a full-width sky-blue banner (Mahfuz asked for full colour): Free initial consultation, one legal aid link, no fees link. Wording drafted by Claude to his brief, in lib/home-page.ts.
Offences rebuilt by charge (Mahfuz chose option A, see offences-research.md): 19 charge pages linked from Home. Appeals left out because its address redirects to Criminal Defence.

## Visual pass, 2026-12-24 (local, uncommitted)
Mahfuz asked to see the proposal in localhost. Reviews as cards with the Google mark and initial (no stars: each review's rating unconfirmed). Offences as six tiles with charge chips (44px tap height), the three other links in a row below. 20 years statement beside a Lady Justice detail cropped from the same photo (`old-bailey-lady-justice-640.webp`, alt="" as decoration, same attribution button). Steps on a line, custody and what-to-bring as two panels, Direct Access as one line. Banner link moved right. Call, WhatsApp and Book as three buttons, form in a bordered card. No copy changed. `restore.sh plain` returns to the version before this.
Phone heights at 375px: offences 1,433px (was about 970), about 658, how instruction works 1,369.
Second go, same day: Mahfuz said "layout is better, UI is not good". All bordered boxes removed (reviews, tiles, chips, panels, form card). Grouping now by 2px ink rules above each group, review quotes in Fraunces, charges as tinted tags filled navy on hover, step markers as open rings. Initial circles removed. `restore.sh boxes` returns to the boxed version.
Third go, same day: research in `ui-research.md`. Mahfuz kept the white page (declined sky and navy fields) and took the bigger type and photo crops. Section headings 56px desktop / 38px phone, statement 44px, review quotes 28px, group titles 24px. Dome detail (`old-bailey-dome-880.webp`, same photo and attribution) under the contact buttons. `restore.sh rules` returns to the version before this.
Fourth go, same day: Mahfuz said the bold serif and black rules looked like a newspaper; chose option B. Fraunces 500 for h1/h2 only (hero h1 was 600); review quotes, group titles, statement, form heading and links in IBM Plex Sans. No rules or borders: soft navy-4% panels (12px corners) for reviews, steps, custody (pale red tint), what to bring, the three extra links and the form; charges as rounded pill tags. Photo crops get 12px corners. `restore.sh newspaper` returns to the version before this.
Fifth go, same day (`image-research.md`): Mahfuz said the Old Bailey dropped conversion in an earlier Grok test and its sky blue is not the brand colour. Hero now uses the Thames daylight photo (`home-thames-1800/960.webp`, made from `hero-home-london.avif`) on white, fading in from the right on desktop and from the top on phones; alt empty and no attribution button until the licence holder and alt text are confirmed. Lady Justice and dome crops removed. Banner on footer navy #232536 with white text. Sky blue gone from Home. Sitewide sub-page heroes still use the Old Bailey (`lib/hero-media.ts`), untouched. `restore.sh panels` returns to the version before this.
Sixth go, same day: reviews on a full-width light grey band (grey-100) with white cards, so the hero photo's bottom edge sits on a ground. Offence groups in soft panels with white pill tags. About strip: rules above and below; links added under the statement using existing site labels only (About, View this practice's BSB Register entry, Authorised to conduct litigation, Direct Access, 4.9 Google Reviews), in `lib/home-page.ts` `aboutLinks`. LinkedIn left out: no existing label. Free initial consultation banner moved above How instruction works so it no longer sits against Speak to someone today. `restore.sh thames` returns to the version before this.
Seventh go, same day: hero stripped to H1, the 24/7 line, Call, and "Regulated by the Bar Standards Board" (Mahfuz: "too much going on"). Removed from hero: 4.9 Google Reviews (still in the reviews band and about links) and the "Book a free consultation / message on Whatsapp" line (WhatsApp FAB and contact section remain). "London and UK" stays: it is part of the H1 text. `restore.sh about` returns to the version before this.
Mahfuz, same day: keep "London and UK" in the H1; hero stays as built.
H1 restored (Mahfuz exact text, 24 Dec): "Secure Your Defence. Protect Your Future." with "London and UK" kept inside the H1; title tag unchanged. Source string `homePage.heroHeading` in lib/home-page.ts; /home-before unaffected.

- 2026-12-24 (UI refine chat): bottom call-back form (`components/home/HomeCallback.tsx`) now two steps: 1) four situations + Something else as buttons (drink/drug driving option removed from `lib/home-help-form.ts`, Mahfuz); 2) name + phone + optional details, with Change link. Arrest keeps the "Call us now" block. Reuses `.home-help-form__*` classes and existing strings only. Not yet in `/styleguide`.
- 2026-12-24 (UI refine chat): H2s 30px phone / 40px desktop (were 38/56, above the H1). Banner legal-aid eligibility link removed from markup (data kept in lib). Mobile <768 sitewide bottom bar restored to Call Now | Book | WhatsApp (navy, pre-29-Nov version) in place of the red police pill; desktop keeps the WhatsApp FAB. Email squares (Lucide mail, mailto:info@astonslaw.com, icon only, btn-secondary) beside header Book (>=768) and hero Call (>=1024). Styleguide spec updated.
