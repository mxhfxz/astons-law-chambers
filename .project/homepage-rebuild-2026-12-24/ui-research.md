# Why the homepage looks like Word, and what to do (2026-12-24)

Status: research and direction. Nothing built from this yet. Unlocks no copy.

## Mahfuz's words
"Layout is better, UI is not good." Then: "a weird amalgam of my style, saas, and AI. It looks like it was made on microsoft word."

## His own style, looked at directly (Azzah Athletics, localhost:3100)
The earlier session's note ("modest headings close to text size, faint separators") was a wrong reading. What Azzah actually does:
- The whole page sits on one colour taken from the subject's photo (terracotta from the backdrop). White is not the ground.
- One deliberate change of ground: a plum radial-gradient section and a dark footer. Not alternating bands.
- Display type is loud: Baloo 2 Extra Bold, 130px hero, 56px section headings. Body is small and quiet. The gap between the two is the hierarchy.
- Real media in most sections: three session videos, a portrait beside the story.
- White pill buttons on the colour field. Hairlines in 20% white on dark.
- Built from a Figma frame at 1920px with exact insets (200px side rails), then scaled.
The Salah/DeenTrack app still uses Expo default colours, so it says nothing about style yet.

## Why the current page reads as Word
- White page, navy text, grey hairlines: the default document look.
- Headings only a step above the body; nothing on the page is large except the hero.
- One photo after the hero; everything else is text.
- Grey tinted tags and thin rules look like highlights and table borders.
- The only colour is the banner, so it reads as a pasted strip.

## Outside evidence
- London criminal firms with strong sites work like Azzah, not like the current page. Hickman & Rose: navy and stone fields, London architecture photo, bold statement type ([site](https://www.hickmanandrose.co.uk/)). Kingsley Napley criminal litigation: full burgundy field, large uppercase display, dark street photo ([page](https://www.kingsleynapley.co.uk/services/expertise/criminal-litigation/)). Both are much larger firms; no conversion figures published. Corker Binning and Matrix blocked the browser (bot check), not viewed.
- Clio's UK list singles out Roulston Urquhart Criminal Defence for "strong imagery" ([Clio](https://www.clio.com/uk/blog/best-law-firm-websites/)). A list, not a test.
- Refactoring UI (Wathan, Schoger; practitioner book, 30,000+ copies): too many borders make a design busy; use spacing and background colour first ([site](https://refactoringui.com/)). That is exactly the first and second attempts here.
- Developers and designers on why AI sites look alike: models return the median of their training data; the fix is to fix type, colour and spacing in advance and hand them over as constraints ([DEV, Alan West](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh), [Creative Bloq](https://www.creativebloq.com/ai/everything-looks-the-same-now-what)). Blogs, not studies.
- Visual appeal is judged in about 50ms and the judgement holds at 500ms (Lindgaard et al. 2006, [Taylor & Francis](https://tandfonline.com/doi/abs/10.1080/01449290500330448)). It measured appeal, not trust or enquiries.
- Law firm redesign case studies report enquiry rises (Dillon Eustace +45% in 6 months, [Together Digital](https://www.togetherdigital.ie/new-landing-version-2)), but agency-published and mixed with SEO. Intellistart warns a redesign alone does not guarantee enquiries ([Intellistart](https://intellistart.co.uk/new-law-firm-website-isnt-working/)).
- Forums: no Reddit or UK Business Forums thread found on "looks like a Word document"; searches returned only blogs.

## Direction: Azzah's method with Astons' subject
1. Ground from the subject. The Old Bailey sky continues from the hero as the page colour through reviews, offences and the statement. One change to the dark footer navy (`bg-footer`, #232536) for How instruction works and the contact section. Two grounds, no alternation; the separate banner merges into the sky part.
2. Loud display, quiet body. Fraunces headings about 56px on desktop (Azzah's section size), the 20 years statement about 44px. IBM Plex body stays 17px.
3. Components that sit on colour: reviews and charges as white surfaces on the sky (colour gives the lift, no grey borders); on navy, hairlines at 20% white and white or outline buttons. Square corners stay (Astons), not Azzah's pills.
4. More of the subject. The Lady Justice crop beside the statement; a second detail crop (dome or stonework) on the navy part, same licence and attribution.
5. Kept: Fraunces, IBM Plex Sans, navy, square buttons, the layout he approved, all wording.

Contrast checked: navy-950 (#0E1628) on sky #9dbddb about 9.4:1; white on #232536 15:1; white text on sky 1.96:1, so white is a surface on the sky, never text.
Risks: white tags on sky must still read as links; two big colour fields could read as "bands" if the join is weak, so the join sits at a natural break (after the statement).
