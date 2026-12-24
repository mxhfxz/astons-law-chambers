# Progress - paused 2026-12-23, waiting on Mahfuz

## State
- Tap-first homepage help form built. LOCAL ONLY: on `main`, uncommitted, not deployed. Do not commit, push or deploy without his go-ahead.
- Files: `components/sections/HomeHelpForm.tsx` (new), `lib/home-help-form.ts` (new, all copy), `app/page.tsx`, `app/preview-styles.css`, `lib/styleguide-spec.ts`, `components/sections/HomeHero.tsx`, `components/site/SiteBehaviour.tsx` (sticky phone bar waits for the whole home hero), `.claude/launch.json` (new, runs the preview).
- Backup: `help-form.patch` in this folder. From the repo root, on a clean copy of `bab242e`: `git apply .project/client-acquisition-2026-12-23/help-form.patch`
- View: `npm run dev`, then http://localhost:3000

- 2026-12-24: card border, background and padding removed at Mahfuz's request; form now sits directly on the hero background. Phone order: hero, logos, form, ticker.
- 2026-12-24 (later): desktop hero copy left-aligned; hero and options share the header grid; options are hairline rows (Offences index pattern) instead of boxes. Name and phone sit side by side on desktop. Home only. Phone hero copy still centred.
- 2026-12-24 (latest): options changed from hairline rows to solid buttons, because arrows and lines read as page links. Desktop 2 x 3 grid, phone stacked, arrest = navy primary. Phone headline stays centred (Mahfuz).
- 2026-12-24 (charm bar): removed from the homepage only. Google 4.9 is a pill beside London and UK; regulator line sits under the CTAs. This replaces the 15 Dec phone rule about keeping the logo strip on the first screen, for Home only. All other pages keep the bar.

## Hero research, 2026-12-24
- Borders make buttons easier to recognise and faster to react to (Luecken, Bruder, Steinicke 2015; read only as a summary on flatisbad.com).
- Closest live match: heatable.co.uk (left headline, review count under it, six solid tiles). farewill.com also uses solid buttons.
- GOV.UK: never preselect an option.
- No published test found for this exact hero. Nothing proves a lift.
- Ideas needing Mahfuz's exact copy: show the review count (46 on 23 Dec) by the headline; a line saying what happens after choosing.

## Copy status
- Six options: Mahfuz's exact text.
- Everything else: drafted by Claude, not explicitly approved. "Change" was added during the build.

## Checked
All six routes, validation, focus, desktop 1440 and 1024, phone 375, type-check, lint.
NOT checked: real delivery, thank-you screen, production build.

## Open decisions
1. Launch the options version, or the plain form?
2. Cover people asking for someone else? Suggested: "I've been arrested, or someone I know has".
3. Ghulam to approve: "It's best to speak to us before the police interview" and "Sending this doesn't mean we're representing you yet".
4. Exclude Mahfuz's own visits from analytics before launch.
5. One agreed real test enquiry on a preview.

## If launching for New Year
Aim for live by 29 Dec. On 23 Dec the Cal.com calendar showed no slots from 31 Dec to at least 10 Jan. Confirm who answers the phone.
Pass rule: 3+ genuine submissions in 28 days. See plan.md sections 0 and 0A.

## 2026-12-24 homepage declutter (LOCAL, uncommitted, awaiting Mahfuz)
- Hero: Book and WhatsApp text links removed. Phone keeps Call Now; desktop action = the six options. Desktop WhatsApp button now shows from load.
- "Speak to an Expert" no longer rendered (component file kept). This also removes the "free 24/7 police station representation" line from Home.
- "What is Direct Access" uses light classes, same text. Phone offence cards: tighter, arrow replaces "Learn more".
- Page height: phone 8,379 to 6,976px; desktop 5,062 to 4,403px.
- UK phone taps on Home since 21 Nov: call 4 (sticky 2, hero 1, red banner 1), WhatsApp 2 (footer, header), book 1 (hero link). Too few to rank buttons.
- Checked 375, 820, 1024, 1440, /about, a practice page, arrest option, type-check, lint. Call visible at all 16 phone scroll stops. NOT checked: production build, form delivery.
- Undo: `before-declutter/` holds the prior versions.
- Existing, not fixed: red police pill sits 6px off the left edge at 375px.

**Superseded later on 2026-12-24** by the homepage rebuild: see `../homepage-rebuild-2026-12-24/README.md`.
