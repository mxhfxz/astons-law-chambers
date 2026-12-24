# Next chat: make the homepage more visual (written 2026-12-24)

Read this first, then `offences-research.md` and `visitor-research.md` here. README.md has the taste notes and change log. The previous handoff is `NEXT-CHAT-done-ux-research.md`.

## The task, in Mahfuz's words
"In the next chat we will apply the research you just did on this section to improve the visual of the homepage, it's very text heavy not engaging. We can use better spacing, layouts, better UI components, etc."

"This section" is Offences covered; the research is `offences-research.md`. The visual work is for the whole homepage.

## The page now (local, http://localhost:3000)
1. Hero: Old Bailey photo, Call, regulator, 4.9 Google Reviews
2. Reviews: three across on desktop, one on phones, moves by one every 5 seconds, pause button
3. Offences covered, by charge: 19 charge pages linked, then Criminal Defence, Police Station, Inquests
4. The 20 years statement, no heading
5. How instruction works: steps, custody advice, what to bring, Direct Access
6. Banner in the hero's sky blue: Free initial consultation, link to the legal aid calculator
7. Speak to someone today: call, WhatsApp, book, call-back form

## Mahfuz's decisions so far
- Old Bailey photo replaced by the Thames daylight photo (Mahfuz, 24 Dec: it dropped conversion in his earlier Grok test; its sky blue is not a brand colour). No practitioner portrait. See image-research.md.
- Section 2 as accordions "makes no sense".
- "Left header, right content is a bit too repeated."
- "20 years", not "nearly 20 years", and it needs room to have impact, not beside a review.
- Fee figures on Home are "overkill"; no Fees link in the banner.
- Reviews: three, moving by one every 5 seconds. Order: reviews, offences, then the statement without its heading or second paragraph.
- Offences by charge.
- He asked for the full-colour banner. Earlier he called a giant logo star, two-tone headline, 1-2-3 numerals, coloured bands and a navy slab "very AI decisions".
- He unlocked "never invent" and "smallest change only" for this homepage only. Copy stays read-only unless he gives the words or asks for a draft.

## What the research found
- Home visitors are mostly deciding whether to trust this lawyer. They next open About (51 of 272) or a practice page (41).
- People search by the name of the charge, so the charge names should stay visible as real links.
- Eight charge pages were not indexed by Google on 23 Dec. Links from Home help discovery but guarantee nothing.
- Home visits were half phone, half desktop; 39 of 48 contact clicks were on phones.
- No published test of a law-firm offence section was found.

## Text-heavy spots seen while building (Claude's view, not his)
- How instruction works is the longest block and still uses the left/right split.
- Offences is about 970px tall at 375px wide, all text links.
- Below the hero there are no images; only the banner breaks up the white.

## State
- Local, uncommitted, on `main` at `bab242e`. Do not commit, push or deploy without his go-ahead.
- Files: `components/home/` (HomePage, HomeReviews, HomeCallback), `lib/home-page.ts`, `app/home-page.css`, `app/page.tsx`. Also changed: `lib/legal-aid-eligibility.ts`.
- `restore.sh new` is this page. `restore.sh accordions` is the version before this session. Neither option has been run since the script was last edited.
- `/home-before` is local only; delete before launch.
- Checked: type-check, lint, desktop and phone widths, all 28 offence links. Not run: production build, screen reader, real phone swipe, reduced-motion setting.

## Still open
- Four review texts, pasted by Mahfuz with names. Placeholders show in local development only (`lib/home-page.ts`); a live build shows Maddie Richards alone, standing still.
- "Nearly 20 years" remains in `app/page.tsx` (Google description), `lib/render-practice-area.ts`, `content/sections/practice-areas.html`, `lib/styleguide-spec.ts` and the old `content/sections/home.html`. He was asked and has not answered.
- About says admitted as a solicitor in 2007, which reads as 19 years. Suggested he check with Ghulam.
- Calculator: bands match GOV.UK and the December 2026 manual, two results corrected. Ghulam has not reviewed the logic or question wording. The live site still has the old bands.
- One real test enquiry through the form. Delivery is untested.
- Theft and burglary have searches but no page. `/practice-areas/appeals` redirects to Criminal Defence.
- The red police button sits about 6px off the left edge at 375px wide.
- "Free 24/7 police station representation" conflicts with the fees page. It is off the new homepage; other pages unchecked.
