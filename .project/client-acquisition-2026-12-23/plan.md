# Client acquisition plan (2026-12-23)

Status: DRAFT for user approval. Nothing here unlocks copy, SERP, schema or code changes.

## 0. CORRECTION (2026-12-23) - overrides sections 1, 3 and 3A where they conflict

User confirmed: 14 form submissions in total, 6 were his own tests, so 8 were genuine (about 2.6 per 28 days).
Tracking recorded 11 successes, so 3 submissions were not tracked.

- The hidden form is NOT enough to explain the 21 Nov drop. At the previous rates, 21 Nov - 8 Dec should have produced about 15 contacts; it produced 5. The form accounts for about 1-2 of the 10 missing.
- Bigger gaps: bookings (about 5 expected, 0 seen), calls (6 expected, 3 seen), WhatsApp (4 expected, 2 seen). Cause not established.
- The user's own testing may also have inflated earlier call, WhatsApp and booking clicks. All earlier contact rates are upper estimates, especially 14-20 Nov.
- Restoring the form is still low risk and worthwhile, but expect about 2-3 genuine enquiries per 28 days, not a return to 11-15%.
- NEW pass rule for the form: 3 or more genuine submissions in 28 days. 0 = replace with the options-first version. 1-2 = inconclusive.
- Before launch, exclude the user's own visits from analytics.

## 0A. BUTTON INVESTIGATION (2026-12-23) - most likely cause of the 21 Nov drop

- `body:has(.hero--lead) #stickyBar{display:none}` originally affected only the homepage. `70f2419` gave every page `.hero--lead`, so the mobile Call / Book / WhatsApp bar vanished sitewide.
- Reproduced at 375x812 on /practice-areas/violent-crimes. Old: Call and Book on 9 of 9 screens. 21 Nov version: Call on 4 of 9, Book on 2 of 9. Live now: Call and WhatsApp on 10 of 10, Book on 3 of 10.
- UK phone visitors who contacted: 26 Aug-20 Nov 53/378 (14.0%); 21 Nov-8 Dec 3/76 (3.9%); 9-22 Dec 9/56 (16.1%). Drop p=0.007, recovery p=0.02 (one-sided Fisher). Small samples, other changes shipped too.
- Sticky Call remounted 9 Dec (`cf1e673`, `10f8567`). Calls are back; Book is still missing from the bar.
- RULE: keep a persistent mobile Call button on every page. Check it after any hero change.

GSC to 21 Dec: clicks per 14 days 29 > 40 > 56 > 64 (20 Oct-14 Dec). Hiring-type queries in the export: 51,002 impressions, 32 clicks, average position 42.
Not indexed: 8 pages never crawled (including /contact and 3 driving pages), 8 content pages crawled but not indexed, mostly new. No technical block found.

## 1. What our own data says

UK visitors only, Vercel Web Analytics. "Contacted" = unique visitors who clicked call, WhatsApp or book, or sent the form. Clicks are not answered calls or clients. Vercel visitor counts are approximate.

| Period | What was live | UK visitors | Contacted | Rate (95% range) |
|---|---|---:|---:|---|
| 1 Jun - 25 Aug | Before the homepage form | 500 | 73 | 14.6% (12-18) |
| 26 Aug - 13 Nov | Homepage form live | 544 | 61 | 11.2% (9-14) |
| 14 - 20 Nov | Form live, police banner removed | 52 | 8 | 15.4% (8-28) |
| 21 Nov - 8 Dec | Redesign, form moved into a pop-up | 131 | 5 | 3.8% (2-9) |
| 9 - 22 Dec | Sticky call and police banner added | 111 | 11 | 9.9% (6-17) |

- The clear fall is the 21 Nov release (`70f2419`, 76 files). Before: visible form and contact panel. After: form behind a "Send a message" button, shorter lead, sitewide heroes and new chrome.
- Many things changed in that release, so the data cannot prove which one did it. The form is the strongest suspect: 11 submissions from 28 Aug to 18 Nov, no starts since 18 Nov.
- 9 Dec looks like a partial recovery. Ranges overlap, so not proven.
- Some November form submissions may be tests. Check against the inbox.
- Volume limit: about 220 UK visitors in 28 days. At 12% that is about 26 contacts. Conversion work alone cannot produce a large increase.

## 2. What the outside evidence says

| Finding | Source | Strength |
|---|---|---|
| Legal clients choose by previous use (21%), recommendation (18%), internet search (11%), referral by another organisation (9%), advert (4%) | [Legal Services Consumer Panel 2026](https://www.legalservicesconsumerpanel.org.uk/wp-content/uploads/2026/07/26.07.06-How-consumers-are-choosing-legal-services-report-2026-FINAL.pdf), n=3,802, read in full | Strong; all legal services, not only crime |
| Only 23% of people facing criminal charges shop around (42% overall) | Same | Strong; small subgroup |
| Of people who compare, 57% compare price and 52% reputation. 63% first learn the price by talking to the provider | Same | Strong |
| Funerals (urgent, distressed purchase): 38% used a director they knew, 26% a personal recommendation, 5% an internet search | [CMA consumer survey 2020](https://assets.publishing.service.gov.uk/media/5e32cfa9e5274a08e020aa43/Consumer_Survey_Findings.pdf) | Strong; different sector, 2020 |
| Vets: location and recommendations are the top reasons for choosing | [CMA vet users survey 2025](https://assets.publishing.service.gov.uk/media/67a3aae008d82b458c553ce8/Quant_Market_Research_Report___Accent.pdf) | Strong; different sector |
| Secret shoppers: 40% of 500 law firms answered the phone, 48% were effectively unreachable | [Clio 2024, reported by 2Civility](https://www.2civility.org/2024-clio-legal-trends-report-fixing-the-first-impression-problem-for-law-firms/) | Medium; US, secondary report |
| Only 37% of 2,241 US companies answered a web lead within an hour; 23% never did | [Harvard Business Review 2011](https://www.researchgate.net/publication/298137032_The_short_life_of_online_sales_leads) | Medium; old, US. The "5-minute rule" is NOT supported by it |
| Local ranking depends on relevance, distance and prominence, including reviews | [Google](https://support.google.com/business/answer/7091) | Strong; no weightings |
| Top map factors: category, proximity, name, address, open now, rating, reviews with text | [Whitespark 2026, 47 experts invited](https://whitespark.ca/local-search-ranking-factors/) | Medium; expert opinion |
| Criminal law firms in the map pack had a median 170 reviews, against 68 for positions 4-20 | [Uprise Digital](https://uprisedigital.com.au/blog/local-seo-for-lawyers/) | Weak-medium; Australia, 12 spots, agency |
| Home-services test: form opened by prominent buttons beat an in-page form by 45% | [Convertica](https://convertica.org/lead-generation-case-study-45-08-increase-in-successful-bookings/) | Weak; one site, no sample size. CONTRADICTS a simple "in-page form always wins" |
| Owners report traffic without enquiries, and recommend call tracking plus a reviewed Business Profile | [UK Business Forums](https://www.ukbusinessforums.co.uk/threads/local-service-business-google-ads.418490/) | Weak; search extracts only, site blocked full reading |
| An owner's competitors topped local results through a Maps listing and asking for reviews | [Hacker News](https://news.ycombinator.com/item?id=47423243) | Weak; one anecdote |
| Google Local Services Ads list criminal lawyers, Greater London only | [Google](https://support.google.com/localservices/answer/6224841?hl=en-GB&gl=uk) | Strong |
| UK legal Google Ads leads quoted at £73-£493 | [Magnify Lab](https://www.magnifylab.com/?p=7168) | Weak; agency, not crime-specific |

Not found or not readable: Reddit (blocked to our tools), full UK Business Forums threads, any controlled test for a UK criminal defence site, and reliable UK criminal defence cost-per-client data.

## 3. The plan

One website change at a time. Everything else on the site is frozen.

### Step 0. Close the leak after the click (this week, no code)
- Ghulam: list every website call, WhatsApp, form and booking since 1 Nov. Answered? Called back, how fast? Private or legal aid? Instructed? Fee?
- Check the 11 form submissions reached an inbox someone reads.
- Agree cover for missed calls and a same-hour reply.
- Weekly log from now on: source, answered, suitable, instructed, fee.
- Decision: if fewer than 8 in 10 calls are answered or returned within the hour, fix that before spending on traffic.

### Step 1. Put the enquiry form back in view (first code change)
- Restore the existing form to the homepage hero, visible without opening a menu. Call stays first.
- Keep current headline, lead and SERP text. Reuse the previously approved form wording.
- Test a real submission on the preview, including delivery, before production.
- Then freeze the site for 28 days (about 220 UK visitors).
- Early check at 14 days: no form starts at all = something is broken or unseen. Investigate.
- PASS: 11% or more of UK visitors contact. FAIL: under 8%. Between: run 14 more days.
- These volumes give direction, not proof.

### Step 2. Reviews and Business Profile (start now, ongoing)
- Ask every finished client, whatever the outcome, with a direct link. No incentives, no filtering, no pressure, and no case details needed.
- Aim: 3-5 a month. Now 46. First milestone 75, then 136, the lowest organic map result seen for "criminal defence solicitors london" on 23 Dec.
- Check category, hours, address, map pin and services. Record monthly calls and website clicks from the profile.

### Step 3. Referrals (start now, ongoing)
- Recommendation, previous use and referral by organisations are the largest routes in the survey data.
- Log which solicitors and past clients send work, thank them, and contact 5 suitable solicitor firms a week about cover, advocacy and private cases they cannot take.
- Judge on instructions after 8 weeks, not on messages sent.

### Step 4. Paid test (only after Step 0 passes; client must approve)
- The client previously declined paid ads, so this is a fresh decision.
- Google Search ads, London, hiring searches for private work only. Exclude legal aid, free, duty solicitor, jobs, and US terms.
- Cap: £1,000. At the agency's quoted range that buys roughly 2-14 leads, so it tests viability only.
- Stop at £500 with no suitable enquiry. Continue only if fees from instructed clients exceed spend.
- Local Services Ads are a second option. Two checks first: Google lists headshots as a requirement, which conflicts with the no-portrait rule, and paying per lead must be cleared against the BSB referral-fee rules.

### Step 5. Fix the offer contradiction (needs Ghulam's facts and exact copy)
- Homepage says "free 24/7 police station representation". Police station and fees pages describe a fee.
- Confirm: is attendance ever free, who funds it, and is the Police Station Qualification held?
- Then state plainly why someone would pay instead of using the free duty solicitor, and what it costs.

## 3A. Working version: only what Mahfuz controls (2026-12-23, REPLACES the order and gates in section 3)

Constraint from user: Ghulam cannot be relied on to act. No step below waits for him.
Success measure: UK visitors who make contact. Answering, follow-up and instruction are the client's side.

1. Form back in view on the homepage (section 3, Step 1, same pass/fail rules). Test delivery on the preview.
2. Freeze the site for 28 days. Log any change the client asks for: date, request, who asked.
3. Monthly one-page report: UK visitors, contacts by channel, change log. State that clicks are not confirmed calls.
4. Business Profile: accuracy checks and monthly calls/clicks, if Mahfuz has manager access (UNCONFIRMED).
5. Optional one-time approvals from the client, none blocking: capped ads test; call-tracking number with no recording (shows answered vs missed); a ready-made review link and message.
6. Get a written answer on the "free 24/7 police station representation" claim. It is his regulatory risk.

Section 3 Steps 0, 2 (asking clients) and 3 are recommendations to the client, not dependencies.
With no client action, expect a recovery towards the earlier 11-15% contact rate at best, not large growth.

## 4. Stop doing
- New article or practice pages, until Step 1 is read.
- Judging by impressions, CTR or `booking_funnel_open` (the old inline calendar inflated it).
- Shipping several changes together.

## 5. Friday scoreboard
UK visitors / contacted / answered / suitable / instructed / fees / new reviews / profile calls / referrals.
