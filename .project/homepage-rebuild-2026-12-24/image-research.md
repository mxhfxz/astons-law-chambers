# Which image fits the visitor (2026-12-24)

Status: research and options. Nothing built. Unlocks no copy.

## Mahfuz's words
"The sky blue is not the Astons brand colour, pushing it onto other parts of the site is not what we want. That image was one I tested in a previous Grok build and it dropped conversion. For another client CCL, I used a skyline of london - the image needs to fit the psychology of the client we want, and their potential emotional state."

## Who is looking (from visitor-research.md and distress-buyer-research)
A defendant, or more often a partner or parent, frightened and in a hurry, often on a phone after an arrest. They want someone calm and competent who replies. They fear court and prison.

## What the evidence says about images
- Law-site practitioners, all opinion from agencies that sell design: avoid "fear montage" imagery (handcuffs, crying people, dark hallways) ([Lawlytics](https://www.lawlytics.com/?p=225243)); skip gavels and handcuffs, use muted navy, grey or soft green, avoid colours that "exacerbate stress" ([PaperStreet](https://www.paperstreet.com/blog/what-makes-the-best-criminal-defense-websites/)); avoid images that may trigger trauma ([JD Supra](https://jdsupra.com/legalnews/attorney-website-design-leading-with-6412901)). Earlier: Paperstreet and dNOVO list courthouse steps with gavels as cliché.
- A courthouse is the thing this visitor fears. That fits Mahfuz's Grok test (conversion fell with the Old Bailey). One test, figures not seen here.
- City skylines are "a safe bet" for law firm headers ([Justia Onward](https://onward.justia.com/amp/key-aspects-to-consider-when-choosing-a-header-image-for-your-law-firm-website)). Opinion, no data.
- Calm: scenes with water, open sky and few people rate as more calming than dense urban scenes; unthreatening scenes matter most ([Ulrich et al. 1991](https://psych.utah.edu/_resources/documents/psych4130/Ulrich%20et%20al_1991.pdf); a recent replication kept the mood effect but not the stress-recovery effect, [PsyPost](https://www.psypost.org/?p=232010)). Lab studies, not websites.
- BrightLocal (1,600+ surveys, urgent-need scenario): owner photo 46% most trusted, generic 33%, none 21%; an impressive building beat a plain one for a professional firm ([BrightLocal](https://www.brightlocal.com/research/images-inspire-trust-local-business-website/)). Stated trust, US, 2014 images. No portrait rule stands.
- No published test of skyline v building v people for a law firm was found. CXL and Optimizely both say test candidates on your own site.
- Real firms: CCL (Mahfuz) darkened City skyline under a white Fraunces headline; Hickman & Rose, St Paul's and City buildings in navy; Kingsley Napley, dark street scene.
- Forums: no r/LegalAdviceUK thread on choosing a lawyer came up; Stop It Now forum (earlier research) shows family members wanting replies and someone who handles their exact offence.

## What the repo already holds
- `public/images/hero-home-london.avif` (5619x3746): Thames, City Hall, the Shard, HMS Belfast, St Paul's far right, clear daylight sky. Open water and sky; few people.
- `public/images/6932d02135f1b6d14298a74a_AdobeStock_30597838.avif` (3936x1700): the City at dusk, Gherkin, Tower 42, pink sky. Dense towers; reads as finance. Adobe Stock: licence holder to confirm.
- The styleguide still lists hero-home-london as the "Tower 42 / Gherkin crop", which no longer matches the file.

## Wider than Home
`lib/hero-media.ts` makes the Old Bailey the sitewide lead-hero image (since 5 Dec). If it dropped conversion, sub-pages carry the same image. The Lady Justice and dome crops on the new Home come from the same courthouse photo. The sky gradient and banner colour were sampled from it.

## Options
A. Thames daylight photo, full width, light treatment. Calmest of the two; London, not finance; no courthouse.
B. Same Thames photo, CCL treatment: darkened under Astons navy (#232536) with white heading. Serious and familiar from CCL; heavier at night on a phone.
C. City at dusk. Warm sky but dense towers that read corporate; licence to confirm.
In all: Lady Justice and dome crops removed (or replaced by crops of the chosen photo); banner moves from photo sky to Astons navy; no sky blue anywhere.
