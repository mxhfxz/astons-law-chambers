# Next chat: close the homepage UI decisions, then carry them across the site (written 2026-12-24)

Mahfuz: "In a new chat we will pick up and close up the UI decisions before moving them across the site."
Earlier handoffs: `NEXT-CHAT-done-visual.md`, `NEXT-CHAT-done-ux-research.md`. Change log: `README.md`.

## State
- Everything is local and uncommitted on `main` (last commit `bab242e`). Do not commit, push or deploy without his go-ahead.
- Dev server: `npm run dev`, homepage at http://localhost:3000. `/home-before` is the old page for comparison (local only; delete before launch).
- Production build passed on 24 Dec (before the last few CSS tweaks); type-check and lint clean apart from 4 existing Google-logo hex warnings.
- Restore points: `restore.sh` modes before, live, new, plain, boxes, rules, newspaper, panels, thames, about; plus `restore/new-v11.tgz` (before the solicitor drafts, not wired into restore.sh).

## Homepage as it stands (agreed with Mahfuz unless marked)
1. Hero, white page: H1 "Secure Your Defence. Protect Your Future." with "London and UK" kept inside the H1 (Mahfuz's exact text, the March 2026 Webflow H1). Line: "Instruct a barrister directly instead of a solicitor. Available 24/7 for police station support." (DRAFT 1B, shown, not yet confirmed as final). Call button, then "Regulated by the Bar Standards Board" under it, no tick. Thames daylight photo (`home-thames-1800/960.webp`) on the right, fading in; alt empty, licence holder unconfirmed. H1 40-52px, copy column 44% so text clears the photo.
2. Google reviews on a full-width light grey band (grey-100), white cards; Google mark beside the name; no stars (ratings unconfirmed). Review texts still needed from Mahfuz (placeholders show in dev only).
3. Offences covered: six soft panels (navy 4%, 12px corners), white pill tags 44px on phones; Criminal Defence, Police Station, Inquests row below. One shared gap (20/16/12px desktop/tablet/phone) for panels and row.
4. About: 20 years statement (IBM Plex 500), then the existing litigation-extension sentence (DRAFT, shown), then links (About, View this practice's BSB Register entry, Authorised to conduct litigation, Direct Access, 4.9 Google Reviews). Grey rules above and below. The "Criminal defence solicitor or barrister" H2 was removed (Mahfuz: not needed).
5. Free initial consultation banner on footer navy #232536, white text, plus the existing legal-aid line "Where legal aid applies, it is available through partner solicitor firms..." (DRAFT 3A, shown). Moved above How instruction works so it no longer sits against Speak to someone today.
6. How instruction works: three step panels and two panels (custody in pale red tint, what to bring with ticks) as one group, same shared gap; Direct Access line as a footnote 48px below.
7. Grey separator, then Speak to someone today: Call, WhatsApp, Book buttons; form in a soft panel.
- Type: Fraunces 500 for H1/H2 only; everything else IBM Plex Sans. No black rules; grouping by soft panels and spacing.

## Decisions to close in the next chat
- Confirm the three drafts as final wording (hero line 1B, litigation sentence, legal-aid line) or give edits. Options are in `../solicitor-search-2026-12-24/drafts.md`.
- Alt text for the Thames photo; who holds its licence.
- Review texts (exact, with names) and whether any carry stars.
- Meta description still says "nearly 20 years" (needs his exact new text).
- Offences section is tall on phones (about 1,500px): accept or tighten.
- Then: which of these UI decisions go sitewide (hero layout, type scale, soft panels, pills, grey band, navy banner) and in what order. Sub-page heroes still use the Old Bailey photo via `lib/hero-media.ts` (Mahfuz: Home only for now). Styleguide (`lib/styleguide-spec.ts`, `/styleguide`) must be updated before or with any sitewide change (OOP rule).

## Search and contact findings (report-only unless noted)
- `may-2026-rebuild-check.md`: rebuild went live about 17-20 May 2026. Seven `/criminal-defence/*` Webflow pages had 404'd since launch; FIXED locally with seven 308 redirects in `next.config.mjs` (uncommitted). "Solicitor" and email links were removed at the rebuild; 07767 number on the old site matches CCL's police station line (ask the client).
- `../solicitor-search-2026-12-24/findings.md`: 16-month Search Console (export in Downloads, "Performance-on-Search-2026-12-17 (4)"): solicitor queries were 41% of query clicks and fell from about 16 to 6 a month after launch; homepage position 10.7 (www) to 49.2 (apex). Legal line: Solicitors Act 1974 s.21 covers implying, not only outright claims.
- Homepage title set to Mahfuz's exact text "Criminal Defence Solicitor or Barrister, London | Astons Law Chambers" (`app/page.tsx`, uncommitted; live still "Astons Law Chambers | Emergency Criminal Defence Lawyer").
- Still to plan: offence-page solicitor FAQs, linking the three existing solicitor-vs-barrister articles, a dedicated page for that search. Ads are the client's, out of scope.

## Rules that bit this session
- Copy and SERP strings: only his exact words. Reuse existing site wording where possible and say where it came from.
- His taste (memory `feedback_no_ai_look_client_subject`): white page, large Fraunces 500 headings, Plex elsewhere, no grey bordered boxes, no black rules, client-fitting imagery (not courthouses). Sky blue is not a brand colour.
- After CSS edits the browser pane sometimes keeps stale CSS: reload and check computed styles before judging.
