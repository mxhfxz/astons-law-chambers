# Sub-page hero: photo or no photo? (SEO + CRO research, 2026-12-24)

Question (Mahfuz): would it be better for SEO and CRO to have images in sub-page heroes or not?
Earlier, separate question (which photo for Home): `../homepage-rebuild-2026-12-24/image-research.md`.

## Decision (Mahfuz, 2026-12-24, after seeing it built)
"The other pages have no hero image, they look broken." Sub-page heroes now carry the homepage's
Thames photo with the same treatment (right 50% fading in from the left ≥1024; below the text on
phones). In the built layout the empty right half read as missing content, not calm. The research
below stands as background; worth a real test later (photo vs none on the busiest offence page).

## Original recommendation (superseded)
Sub-pages: no photo. White, left-aligned hero with H1, the existing short line, Call + email square,
and the BSB line, and a shorter hero so the page content starts sooner. Home keeps the Thames photo
as the one place with imagery. Treat it as a default to test, not a settled fact: no study isolates
photo vs no photo on a law-firm service page.

## What practitioners and testers report (CRO)
- NiceJob (local-service sites, their own A/B test library): replacing the mobile hero image with a large
  tap-to-call button raised conversion. No sample size or lift published.
  https://get.nicejob.com/resources/hero-block-hero-image-vs-tap-to-call-button
- Bluestout (Shopify agency test): removing an image hurt desktop but helped mobile, where it was
  "too distracting". Different industry; shows device split matters.
  https://bluestout.com/?p=3309
- Conversion Rate Experts, Party Hard Travel: a shallower hero image lifted sign-ups ~5%; ~13% more
  visitors saw the content below. Travel, not legal.
  https://conversion-rate-experts.com/party-hard-travel-hero-redesign-win-report/
- Mida (aggregated A/B results): hero-image tests win about 10% of the time across industries, ~15% on
  homepages; they advise testing headline copy first. Image is rarely the lever.
  https://www.mida.so/change-types/hero-image
- Against: VWO's case where photos of people roughly doubled conversion over painted art (swap, not
  removal) https://vwo.com/blog/human-landing-page-increase-conversion-rate ; BrightLocal survey: sites with
  an owner photo most trusted (46%), generic 33%, no image 21% (stated trust, US, 2014)
  https://www.brightlocal.com/research/images-inspire-trust-local-business-website/ .
  Owner portrait is banned here, and the Thames photo is generic, so the strongest pro-image case does not apply.
- Mahfuz's own Grok test: the Old Bailey hero dropped conversion. One test, figures not seen here.

## SEO
- Google's John Mueller: stock photos don't matter for web search directly; widely used stock makes Image
  Search harder because Google shows one copy. https://www.seroundtable.com/stock-photography-for-google-web-search-does-not-matter-29699.html
  He also notes visual search is rare in many areas. https://www.seroundtable.com/google-searching-visually-is-rare-34193.html
- Speed: the hero image is usually the Largest Contentful Paint element; a text headline paints as soon as
  its font is ready. https://www.corewebvitals.io/pagespeed/fix-slow-hero-images-core-web-vitals
  State of Web Vitals data: sites with hero images over 300 KB pass LCP 77% vs 84% under 40 KB
  (correlation). https://www.corewebvitals.io/state-of-cwv/explorer/metrics.lcp.size
  Ranking weight of Core Web Vitals is modest; relevance matters more (Search Engine Journal).
  https://searchenginejournal.com/googles-mueller-flags-a-case-on-why-lcp-fixes-miss-the-target/581413/
- Net: a photo gives no ranking gain here; no photo is slightly faster. SEO is close to neutral either way.

## What UK criminal defence firms do on offence pages (checked 24 Dec, desktop)
- Hodge Jones & Allen, assault: white, text only (breadcrumb, H1, intro). https://www.hja.net/legal-services/criminal-defence/assault-solicitors/
- Kangs, ABH: black field, text only, one CTA. https://www.kangssolicitors.co.uk/services/criminal-litigation/actual-bodily-harm-abh-solicitors/
- JMW, serious assault: blue gradient, H1 + call button, no photo. https://www.jmw.co.uk/services-for-you/criminal-defence/serious-assault-defence
- Lewis Nedas, violent crime: dark navy field, centred H1, no photo. https://lewisnedas.co.uk/service/violent-crime/
- Lawtons, ABH/GBH: darkened sea-spray photo behind the H1. https://www.lawtonslaw.co.uk/specialist-areas/serious-violence-and-assault/abh-and-gbh-solicitors/
- 4 of 5 text-led. Five pages only; shows the norm, not what converts.

## Sources that turned up nothing
- Forums: no Reddit (r/web_design, r/LawFirm, r/smallbusiness) or UK Business Forums threads on hero
  image vs none came up in four searches.
- Surveys: nothing newer than BrightLocal 2014 on image vs no image.
- UX bodies: not searched further; the practitioner and real-world evidence was enough to decide a default.

## Weak points
- Every test above is vendor-published, outside legal, with no sample sizes for the closest (NiceJob).
- The right side of a white desktop hero will be empty. Mitigation: shorter hero, not filler.
- Worth a real test once traffic allows: Thames photo vs none on the busiest offence page.
