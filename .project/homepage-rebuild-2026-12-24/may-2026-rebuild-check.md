# Did the May 2026 rebuild cause the drop in contacts? (2026-12-24)

Status: investigation, phase 1 (evidence). Nothing changed on the site.

## Mahfuz's words
"My client said the contacts have dropped significantly since May 2025" (corrected to May 2026). "Treat the Webflow-to-Next.js rebuild as the prime suspect and check it."

## Timeline from the repo
- 2026-05-13: Webflow build scrapped; Next.js rebuild starts. Handoff note: old live site used `/criminal-defence/[slug]`; "301 redirects needed for existing live pages before launch".
- 2026-05-17: production robots.txt and sitemap "for astonslaw.com launch"; 2026-05-20 "record live deploy". New site live about 17-20 May.
- 2026-05-22: "301-recover 404'd legacy URLs" (`/offences/*`, `/transparency/*`, `/violent-crimes`, `/drug-offences`, `/fraud-allegations`). These 404'd for about 2-5 days.
- 2026-05-24: "barrister" stripped from meta titles.
- 2026-05-30: `/uk-immigration/*` redirected after a Search Console 404 report (about 10-13 days of 404s).
- 2026-06-09 and 06-15: firewall rules (Singapore challenge; 16 scraper ASNs denied). After the drop began, so not the start of it.

## Live checks (curl and browser, 24 Dec)
- `www` and `http` 308 to `https://astonslaw.com`; canonical is the apex. Search Console still lists `www.astonslaw.com/` as the top page. Webflow sites normally serve `www`, so the preferred host changed in the move.
- robots.txt allows everything but /styleguide; sitemap has 60 URLs on the apex.
- Homepage: one rendered H1 ("Criminal Defence Lawyers London and UK"), title "Astons Law Chambers | Emergency Criminal Defence Lawyer". The not-found page's markup sits in the Next.js script payload (normal), not in the rendered page.
- **Every `/criminal-defence/<slug>` tried returns 404**: drug-offences, fraud, sexual-offences, violent-crimes, youth-crimes, driving-offences, police-station-representation. Only bare `/criminal-defence` is redirected. Also 404: `/contact-us`, `/services`, `/home`. Real old slugs not yet confirmed (needs the archived site).
- Desktop live hero has no Call button: only "Book a free consultation" and "message on Whatsapp" text links; the phone number is only in the top strip and on the mobile call button.

## Ranked suspects
1. **Scope cut to criminal only.** The old site had immigration, family, civil, regulatory, licensing, POCA and extradition pages (now redirected to `/practice-areas` or the hub). Any contacts those pages brought stopped by design. Ask the client whether past contacts included that work.
2. **Old `/criminal-defence/*` pages 404 since launch.** If they ranked or had links, that search traffic was lost and the 404s still stand. Needs the real old slugs.
3. **Contact routes cut.** New site: phone, WhatsApp, cal.com only; email and any Webflow form removed (a hero form came back on 2026-08-25). If the Webflow site took form or email enquiries, those stopped. Needs the archived site.
4. **Other legacy URLs 404'd for days, and many were sent to hubs rather than matching pages** (`/offences/:path*` to `/practice-areas`, `/blog` and `/news` to Home, `/transparency/:path*` to Home). Google treats redirects to a broader page as weaker; content that ranked was dropped.
5. **Preferred host change, www to apex.** Usually settles in weeks with 301/308 in place; check Search Console uses a Domain property so both hosts are counted.
6. **Repeated title and H1 rewrites after launch** (barrister stripped, keyword titles, eyebrow H1 then H2 headline, five H1 forms). Each reset Google's reading of Home. Smaller effect than 1-4.
7. **Measurement.** "Contacts" may mean the client's calls. If they were counted from Webflow form emails before and call clicks now, the two are not comparable.

Not suspects for a May start: firewall (June), Old Bailey hero image (December).

## Evidence still needed
- Archived Webflow homepage and site list from before 17 May 2026 (Wayback Machine): old URLs, H1, title, form or email, phone numbers shown.
- Search Console Pages report for March-June 2026 (clicks per URL before and after launch) and the 404 report.
- What the client counts as a contact, and whether non-criminal enquiries were part of it.

## Archive check (Wayback Machine, opened on Mahfuz's go-ahead, 24 Dec)
Old site served from `www.astonslaw.com`. 50 HTML URLs captured from 2024 to 16 May 2026.

### Old homepage, by snapshot
| Snapshot | Title | H1 | Contact routes on the page |
|---|---|---|---|
| 2025-06-17 | Criminal Defence Solicitors UK, Expert Legal Support, Astons Law | not captured | not captured |
| 2026-03-08 | Astons Law Chambers, Solicitors, Legal Aid Available | Secure Your Defence. Protect Your Future. | phone 07922 247 999 and 07767 268 607, 4 email links, 4 cal.com links |
| 2026-04-22 | Criminal Defence Solicitor, Astons Law Chambers, London & UK | Criminal Defence Solicitors & Barristers / Criminal Defence When It Matters Most | phone 07922, 4 email links, 3 cal.com links |
| 2026-05-15 (last Webflow) | Criminal Defence Solicitor, Astons Law Chambers, London & UK | Criminal Defence Lawyer | phone 07922, WhatsApp, cal.com, 3 email links to info@ with subjects (police interview, court summons, general). No form |
Meta description on 15 May: "...24/7 criminal defence solicitors in London. Legal aid available. Book a free consultation."

So the emotional H1 Mahfuz remembers was live in March 2026 and was replaced in April, still on Webflow, before the rebuild.

### Old URLs on the live site today
- 404: all seven `/criminal-defence/*` practice pages live on 8 May 2026 (appeals, driving-offences, drug-offences, inquests, police-station-representation, violent-crimes, youth-crimes); `/blog/the-online-safety-act`; `/posts/cross-examination-example-blog`.
- Redirect to the homepage rather than a matching page: `/transparency/bar-standards-board-regulation-register`, `/transparency/our-services-practice-areas`, `/transparency/pricing-and-fees` (a `/fees` page exists).
- All other old URLs redirect to a related page (two hops: www to apex, then the redirect).
- No immigration, family or civil pages were captured; the removed-area redirects may cover URLs the archive never saw. Suspect 1 below is weaker than first thought.

### What changed at the rebuild that the archive confirms
1. Seven current practice pages turned into 404s at launch and still are. These were the newest pages Google had for the main offences.
2. "Solicitor(s)" left the homepage title and description (it had been in every title since at least June 2025). Home's queries are largely "criminal solicitor/lawyer London"; dropping the word changes which searches the page matches. Positioning rule: the site markets a barrister, so this was deliberate; any return needs a regulatory check.
3. Email removed. The old homepage had ready-made email links for the two commonest situations.
4. Second number 07767 268 607 shown in March 2026, gone by April. The client confirmed it is not an Astons number. The same number appears as the police station call-out line on the Central Chambers Law site (Mahfuz's own CCL screenshot). Worth asking the client whether calls to it used to reach Ghulam as referrals.

### Revised ranking
1. Seven `/criminal-defence/*` pages 404 since launch (confirmed).
2. "Solicitor" removed from title and description (confirmed; deliberate).
3. Email contact removed (confirmed).
4. H1 and title churn from March 2026 onwards, on Webflow then Next.js.
5. Host change www to apex; old URLs now two redirect hops.
6. The 07767 line, if it carried referral calls (to ask).
Scope cut to criminal-only: lower, as the archive shows no non-criminal pages in the last year.

## Fix 1, local and uncommitted (2026-12-24)
Seven redirects added to `next.config.mjs` (one hop, 308 permanent): appeals to /practice-areas/criminal-defence; driving-offences, drug-offences, inquests, violent-crimes, youth-crimes to the matching /practice-areas pages; police-station-representation to /police-station-representation. Verified on localhost: each 308 then 200. Not live until committed and deployed.
