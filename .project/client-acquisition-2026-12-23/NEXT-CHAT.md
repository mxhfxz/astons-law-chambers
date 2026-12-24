> **Superseded 2026-12-24.** Start at `../homepage-rebuild-2026-12-24/NEXT-CHAT.md`. Kept for its facts and pre-launch list.

# Next chat: declutter the homepage UI (written 2026-12-24)

Read this first, then `progress.md`. `plan.md` sections 0 and 0A override the rest of that file.

## The task (Mahfuz, 24 Dec)
"We need to optimise the UI, it looks way too cluttered and I want to know if conversion can be improved through this."
Not yet clear whether he means the hero or the whole homepage. Ask, or start with the hero.

## State
- Local only, uncommitted, on `main` at `bab242e`. Nothing pushed or live. Do not commit, push or deploy without his go-ahead.
- Backup: `help-form.patch` in this folder.
- Run: `npm run dev`, http://localhost:3000

## What competes for attention in the hero now
Desktop: red banner call, header "Book a Free Initial Call", Google pill, Book link, WhatsApp link, regulator link, six options, floating WhatsApp button, plus five nav links.
Phone first screen: red banner call, header Call Now, Google pill, hero Call Now, Book link, WhatsApp link, regulator link, then the question and first option.
- Three separate Call actions on the phone's first screen.
- Two different labels for one booking action: "Book a Free Initial Call" and "Book a free consultation".
- WhatsApp appears twice on desktop.
Only the hero was reviewed closely. The rest of the homepage has not been assessed for clutter.

## Can decluttering improve conversion? Honest position
- Plausible, not proven. No published test found for a hero like this.
- Traffic is about 220 UK visitors in 28 days, too low for an A/B test. Use one change, then 28 days.
- Warning from his own data: when the persistent phone Call bar vanished on 21 Nov, UK phone contact went from 14.0% (53/378) to 3.9% (3/76), then 16.1% (9/56) after a Call button returned. Strong evidence, not proof. Cut duplicates, but keep one Call button always visible on phones.

## Decisions he has made
- Tap-first options form, in his exact six options (`lib/home-help-form.ts`).
- Desktop hero left-aligned, phone hero centred.
- Options must look like actions, not page links. Must fit the site, not look bolted on.
- Google rating as a pill beside "London and UK". He asked whether to drop the charm bar; it was removed on the homepage only.

## Not approved or not answered
- All form wording other than the six options.
- Regulator as text, or the yellow logo.
- "4.9 from 46 Google reviews" and "Choose one, then leave your number or call us."
- Widening option one to people asking for someone else.

## Before launch
- Real delivery and the thank-you screen are untested. One agreed test enquiry on a preview.
- Production build not run on these changes.
- Exclude his own visits from analytics.
- Ghulam to approve two lines (see progress.md) and clear up "free 24/7 police station representation", which conflicts with the fees pages.
- For New Year: live by 29 Dec, and confirm who answers the phone.

## Facts not to get wrong
- 14 form submissions, 6 were his tests, so 8 genuine in about 12 weeks. The form is not the main cause of the November drop.
- The six options are a starting guess. No dataset ranks why people contact a criminal lawyer.
- Ghulam rarely acts on recommendations. Plans must not depend on him.

## Checks that caught real mistakes
- Measure alignment against the header. `.max-w-wide` renders at 1280px, not 1360px.
- After any hero change, check the phone sticky bar (`SiteBehaviour.tsx`, `syncStickyBar`) on Home and a practice page.
- Check 375, 820, 1024 and 1440 wide, and one other page such as /about.
