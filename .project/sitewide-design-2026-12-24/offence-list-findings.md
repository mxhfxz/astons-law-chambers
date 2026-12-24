# Listing every offence on parent pages (CCL pattern) — feedback, 2026-12-24

Mahfuz: "Something I did that seemed to help CCL was make pages that just list all of the assaults they
cover." Later: "My client covers all violent crimes, I just don't have time to write every page. I'm doing it
all alone on £250 a month, so if listing everything will get more clients, I have more breathing room."

## Recommendation
Yes, do it, as a plain list on each parent page, not new pages. It's the cheapest thing on the table: one list
per parent, no writing per offence, and every name on it can become a full page later when time allows.
Expect it to help visitors far more than rankings.

## What it does and doesn't do
- Helps the visitor confirm "do they handle my charge?" — the thing family members look for. Earlier project
  research on the Stop It Now forum found relatives wanting someone who handles their exact offence
  (`../homepage-rebuild-2026-12-24/image-research.md`, forums line).
- Small SEO help only. Agency guides agree a list on an overview page rarely ranks for a specific charge
  ("a single page listing every practice area won't rank for '[area] solicitor [city]'") — Grow Law
  https://growlaw.co/blog/law-firm-practice-area-pages ; but minor or overlapping services can sit on an
  overview page — SPB Web https://www.spbweb.com/post/services-page-vs-service-pages-local-business .
  So: the list adds relevance and catches some long-tail visits; dedicated pages still win for big charges.
- Real-world: CCL's crime page lists ~24 areas plus a "Don't see your issue?" line naming more
  (https://www.centralchamberslaw.com/practice/crime). Lawtons' violent crime page lists only offences that
  have their own pages (https://www.lawtonslaw.co.uk/specialist-areas/serious-violence-and-assault/).
- Your CCL result is one anecdote; other changes happened at the same time, so treat it as a hint.

## Weak points
- No forum or practitioner thread found that tests "list on page" vs not (four searches); evidence is
  agency opinion plus one real example each way.
- Listing an offence says the practice takes it. Only list what the client confirms. Violent crimes:
  confirmed by Mahfuz 2026-12-24 ("covers all violent crimes"). Other parents need the same yes.

## How it would look (UI already in the system)
Under "Offences we defend in this area" on each parent page: a short heading and the offence names as the
homepage's white 6px tags in a soft panel (non-linking), linked ones first if a page exists. Data in
`lib/practice-areas.ts` (one array per parent). No statute section numbers.

## Draft list for Violent Crimes (needs Mahfuz's approval — copy rule)
Already have pages: Actual Bodily Harm, Grievous Bodily Harm, Knife Crime, Domestic Abuse & Coercive Control,
Robbery, Armed Robbery, Common Assault.
Proposed additions (standard offence names, no claims): Affray, Violent Disorder, Riot, Assault on an
Emergency Worker, Assault by Beating, Wounding with Intent, Threats to Kill, False Imprisonment, Kidnapping,
Harassment, Stalking, Manslaughter, Murder, Attempted Murder.

## Rolled out to every offence parent (Mahfuz, 2026-12-24: "If it's a criminal offence, add it. He is a
## criminal law barrister, with a litigation certificate.")
Scope check: BSB authorisation to conduct litigation is a practising-certificate extension that covers the
conduct of litigation in all areas of practice; it does not restrict offence types
(https://www.barstandardsboard.org.uk/for-barristers/conducting-litigation.html ; Bar Council direct access
and conduct of litigation guidance https://www.barcouncilethics.co.uk/documents/conducting-litigation/).
Lists live in `lib/practice-areas.ts` `alsoCovered` (standard offence names, no statute numbers):
Violent Crimes 18 (14 approved + Racially Aggravated Assault, Non-Fatal Strangulation, Child Cruelty,
Possession of an Offensive Weapon), Criminal Defence 20, Fraud 15, Youth Crimes 14, Driving 13, Sexual
Offences 12, Drugs 11. Inquests: none (not an offence). List-only parents (Criminal Defence, Youth, Fraud)
render the list under the existing "Offences we defend in this area" heading.
