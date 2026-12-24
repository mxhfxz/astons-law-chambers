# Winning back "solicitor" searches without claiming to be one (2026-12-24)

Status: research and options. Nothing built. SERP strings and copy stay locked until Mahfuz gives exact text.

## Mahfuz's words
"Find as many ways we can get back to leveraging the SEO that 'solicitors' got the site without blatantly violating BSB standards. They aren't nearly as strict as they state on the site, so we have some wiggle room - only outright claims will be an issue saying 'Ghulam is a solicitor' for example."

## The prize (Search Console export, top 1,000 UK queries, 3 months to 21 Nov 2026)
- "solicitor" queries: 328 of 1,000, 34,206 impressions, 19 clicks, positions mostly 15-55.
- "barrister" queries: 77, 2,762 impressions, 0 clicks. "lawyer": 80,980 impressions (much of it US).
- Top: criminal defence solicitors 2,805; criminal solicitors 1,569; crime solicitors 1,399; criminal law solicitors 1,240; serious crime solicitors 1,099; assault 776; armed robbery 774; bail offences 760; criminal defence solicitors london 640 (2 clicks); criminal solicitors london 633 (3); county lines 625; police station 623; crown court 512.
- Memory (client, 24 May 2026): after "barrister" and "direct access" were forced into titles and copy, calls fell from about 40 a week to zero. The old Webflow titles all said "Solicitor(s)".

## Where the line actually is
- It is not only a BSB matter. Solicitors Act 1974 s.21 makes it a criminal offence for an unqualified person to wilfully pretend to be a solicitor **or use any name, title, addition or description implying** they are qualified ([legislation.gov.uk](https://legislation.gov.uk/ukpga/1974/47/section/21/enacted?view=plain); [SRA guidance](https://www.sra.org.uk/solicitors/guidance/disciplinary-bringing-criminal-proceedings/)). Qualified means admitted, on the roll and holding a practising certificate ([SRA](https://www.sra.org.uk/solicitors/guidance/practising-certificate/)). So implication counts, not just "Ghulam is a solicitor".
- BSB rC19: do not mislead clients or prospective clients about status ([BSB Handbook](https://www.barstandardsboard.org.uk/the-bsb-handbook.html?q=mislead)). The BSB fined a barrister for an unsupportable website claim ([Legal Futures](https://www.legalfutures.co.uk/latest-news/bar-council-warns-barristers-bending-truth-online-marketing)).
- Consumer law: since 6 April 2025 the DMCC Act bans misleading actions including an "overall presentation" likely to deceive; CMA fines up to 10% of turnover ([CMS](https://cms.law/en/gbr/legal-updates/game-changing-consumer-protection-provisions-under-the-dmcc-act-come-into-force-are-you-prepared), [Cooley](https://www.cooley.com/news/insight/2025/2025-04-14-new-uk-consumer-law-regime-comes-into-force)).
- Practical test: would a reader of the title, heading or listing reasonably think Astons is a solicitors' firm? If yes, it is over the line, whatever the small print says. Using the word to describe what solicitors do, what the visitor may need, or how Astons compares is fine.

## Tactics, lowest risk first
| # | Tactic | Example shape (wording needs Mahfuz's exact text) | Risk | Why it works |
|---|---|---|---|---|
| 1 | Answer the solicitor question on offence pages | FAQ "Do I need a solicitor for an armed robbery charge?" answered truthfully on each charge page | Low | Matches queries like "armed robbery solicitors" (774), "county lines solicitors" (625); page stays honest |
| 2 | Comparison and decision articles (already 3 exist) | "Criminal defence solicitor vs barrister", "Do I need a solicitor for Magistrates' Court", "Why instruct a litigation-authorised barrister instead of a solicitor" | Low | Real example: defence-barrister.co.uk ranks with a barristers-and-solicitors guide ([site](https://defence-barrister.co.uk/barristers-and-solicitors)). Existing three have no clicks yet: link them from Home, offence pages and the nav |
| 3 | Legal aid through partner solicitor firms | "Legal aid is arranged through partner solicitor firms" on legal-aid, police station and offence pages | Low | True (verified facts); catches "legal aid criminal solicitor" intent |
| 4 | "Without a solicitor" framing | Titles or headings of the shape "Criminal Defence Without a Solicitor, London" | Low-medium | Puts the word in the SERP string while saying the opposite of a claim. Bar Council notes most direct-access barristers do not run the case, but Ghulam is litigation-authorised, so it is accurate here ([Bar Council](https://barcouncil.org.uk/instructing-a-barrister/public-access/)) |
| 5 | Litigation authorisation, stated as capability | "Authorised to conduct litigation: handles the steps a solicitor would normally take" | Low-medium | Accurate (BSB register); answers the real worry behind solicitor searches (who runs my case) |
| 6 | Career history | "Admitted as a solicitor in 2007, now a barrister" on About and in the about strip | Medium | Strong trust signal and true. Must confirm with the client whether he is still on the roll and how he wants it worded; "former solicitor" only if he is off the roll |
| 7 | Situation pages that name the solicitor step | Police station page: "duty solicitor or your own lawyer" explainer | Low | Matches "police station solicitors" (623) by explaining the choice |
| 9 | Google Business Profile wording | Primary category stays Barrister; services list "Criminal defence", "Police station support" | Low | Do not pick "Solicitor" as a category |

## Over the line (do not ship)
- "Criminal Defence Solicitor(s)" as the brand line in a title, H1, GBP name or category (the old Webflow title).
- "Our solicitors", "Speak to a solicitor now", "Astons Solicitors", schema `jobTitle: Solicitor`.
- Testimonials or ad copy that call Ghulam a solicitor.

## Open
- Ghulam's roll status (still on the roll as non-practising, or removed) decides tactic 6.
- Schema stays locked (SCHEMA-LOCK.md); none of this needs schema.
- Copy rule: every string above needs Mahfuz's exact words before it ships.

## Getting "Criminal Defence Solicitor" back (Mahfuz, 24 Dec: ads are the client's business, out of scope)
Not known yet: whether that phrase drove most clicks before May. Search Console keeps 16 months, so a Jan-May 2026 Queries and Pages export would settle it.

Title options, by risk (exact text still Mahfuz's):
| Shape | Contains exact phrase | Risk |
|---|---|---|
| Criminal Defence Solicitor, Astons Law Chambers (old Webflow) | yes | Over the line: brand presented as a solicitor |
| Criminal Defence Solicitor or Barrister, London, Astons Law Chambers | yes | Medium: frames a choice, not a claim; the page must answer it plainly |
| Instead of a Criminal Defence Solicitor, Astons Law Chambers | yes | Low-medium |
| Criminal Defence Without a Solicitor, London | no (both words present) | Low |

Other ways to match the phrase honestly:
- A dedicated page built around the search: "criminal defence solicitor or barrister in London", promoted from the existing insight article, linked from Home, nav and offence pages with that anchor text.
- One honest Home sentence and an H2 that use the phrase about the visitor's search, not about Astons.
- Meta description that names the choice.
- Reviews: clients often write "solicitor"; Google reads review text for local results. Do not prompt for that word.
Limits: Google matches meaning, so the site already appears for these queries at positions 15-55 with a "lawyer" title. Rank there is held back more by authority, local pack and links than by one word in a title.

## 16-month Search Console evidence (export "Performance-on-Search-2026-12-17 (4)", 15 Aug 2025 - 14 Dec 2026, web, all pages)
Monthly Google clicks (all queries): Oct 2025 72, Nov 92, Dec 90, Jan 2026 99, Feb 71, Mar 48, Apr 70, May 72, Jun 61, Jul 102, Aug 126, Sep 125, Oct 81, Nov 102, 1-14 Dec 64. Total search clicks did not fall after launch.

What did change:
- Solicitor queries: 190 of 458 query-attributed clicks over 16 months (41%), 186,897 impressions. Barrister queries: 2 clicks.
- The two 3-month exports after launch show 19 solicitor clicks per quarter (about 6 a month). That leaves about 150 solicitor clicks in the 9.5 months before launch (about 16 a month). Estimate: solicitor clicks fell by roughly two thirds after the rebuild. Limits: top 1,000 queries only; anonymised queries excluded; overlapping windows.
- Homepage: `www.astonslaw.com/` 931 clicks at average position 10.7; `astonslaw.com/` 115 clicks at 49.2. The homepage lost most of its ranking in the move to the bare domain with the new title.
- Clicks after launch shifted to information pages (first-24-hours guide 94, timescales 66) and brand searches ("astons law" 90). Those are readers, not people hiring. Hiring-intent clicks ("criminal defence solicitors", "criminal solicitors london", "legal aid criminal solicitors") are what fell.
- A real query, "emergency 24/7 criminal defence solicitors - astons law london" (11 clicks, position 1.1), is people typing the old Webflow title back in.

Reading: the contact drop fits a fall in hiring-intent "solicitor" clicks to the homepage, hidden inside a stable total that was propped up by guides and brand searches.

## Change, local and uncommitted (2026-12-24)
Homepage title, `app/page.tsx`: "Astons Law Chambers | Emergency Criminal Defence Lawyer" -> "Criminal Defence Solicitor or Barrister, London | Astons Law Chambers" (Mahfuz exact text). OG and Twitter titles follow. 69 characters, so Google may cut the end on some screens. Description unchanged.
