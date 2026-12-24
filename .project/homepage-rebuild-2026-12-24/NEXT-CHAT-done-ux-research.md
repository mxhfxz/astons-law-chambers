> **Superseded 2026-12-24:** research done and the new order is built locally. See `visitor-research.md` and the end of `README.md`. Open: two more review texts, real form delivery test.

# Next chat: homepage UX, starting from the user (written 2026-12-24)

Read this first, then `README.md` here and `../distress-buyer-research-2026-12-24/findings.md`.

## The task, in Mahfuz's words
"Some of the decisions you've made look better but don't work in terms of UX. Such as the section 2, it doesn't work as accordions, it makes no sense. So in the new chat you will do research from real sources and sites to better improve the UX for conversion in terms of who the user is, not in isolation."

- Research first. Show him what it means for the page before building.
- Judge the page as one journey for a real person, not section by section.
- Section 2 is his example, not the whole list. He has not said what should replace it.

## Decided
- Keep the Old Bailey photo and its current crop. Settled, do not reopen.
- He said the rebuild "is good" but the first version was "very AI decisions". See README for the taste notes from Azzah and Salah.
- He unlocked "never invent" and "smallest change only" for this homepage only.
- No practitioner portrait. Copy is read-only unless he gives the exact words.
- Research must use examples proven to work, not big brands (his instruction). Name sample sizes and gaps.

## State
- Local only, uncommitted, on `main` at `bab242e`. Do not commit, push or deploy without his go-ahead.
- `npm run dev`, then `/` is the new page and `/home-before` is the page before this work (local only; delete before launch).
- Page order now: hero, six options as accordions, How instruction works, Is the first call free?, Who We Are, Offences covered, call-back form.
- Files: `components/home/`, `lib/home-page.ts`, `app/home-page.css`, `app/page.tsx`.
- Revert: `.project/homepage-rebuild-2026-12-24/restore.sh before` (also `live`, `soft`, `star`, `new`). `new` is the page as it stands now.

## Section 2: what it is, and why it may fail
Six accordions, all closed. Each opens existing site text, a guide link, Call and "Ask for a call back".
Possible reasons, the previous agent's guesses, not Mahfuz's words:
- Someone in a hurry gets a tap, then reading, before any help.
- The labels are first person ("I've been arrested"), but someone in custody has no phone. The visitor is often a parent or partner.
- Closed rows hide the reassurance the page was meant to give.
- The answers are general text, and Call is already in the hero and header.
- It treats an arrest tonight and a court date next month the same.

## Who the user is: known and not known
- Phone matters: 69% of Google clicks over 16 months were mobile (dsgnly `CS-Astons.md`).
- About 220 UK visitors in 28 days, so no A/B test.
- UK phone visitors on Home, 21 Nov to 24 Dec: 4 calls, 2 WhatsApp, 1 booking. Too few to rank buttons.
- 90 days to 14 Nov: 15 people called from the hero, 8 sent the old form, some of them Mahfuz's tests.
- Forum threads: relatives asking, worry about cost, whether a lawyer is needed, solicitors who do not reply.
- Only 23% of people facing criminal charges shop around (LSCP 2026, in `../client-acquisition-2026-12-23/plan.md`).
- Not known: how visitors split between custody now, interview, charged, driving and relatives; what they search before landing; what calls are actually about. Search Console queries and landing pages are the obvious first source. Mahfuz or Ghulam may know the calls.

## Research limits met so far
- Reddit is blocked to the search tool. Mumsnet, Stop It Now and Warrior Forum were readable.
- No credible law-firm A/B test was found.

## Still open
- Real Google reviews: need exact text from him.
- One real test enquiry through the form. Delivery is untested.
- "Free 24/7 police station representation" conflicts with the fees page. It is off the new homepage; check other pages.
- Large headline uses tighter lines than his 140% rule, on Home only.
- The red police pill sits 6px off the left edge at 375px wide.
