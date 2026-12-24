# TODO

Parked items to fix later. Added 2026-12-19.

## Branches to review and migrate to main (tomorrow)

- `origin/cursor/homepage-hero-lead-unlock-afed` (11 commits not on main): homepage hero lead, police banner, sticky work. Decide what to migrate.
- `origin/cursor/remove-ga-consent-banner-d159` (2 commits not on main): removes Google Analytics and cookie banner. Decide what to migrate.
- Local worktree `.claude/worktrees/seo-tier1-fixes` (branch `worktree-seo-tier1-fixes`) has uncommitted edits to `app/layout.tsx`, `next.config.mjs`, `package-lock.json`. Review before touching.
- Stash `stash@{0}` (session handoff doc WIP from `fix/seo-keyword-restore-2026-05-24`).
- GitHub reports 5 dependency vulnerabilities (2 high, 3 moderate) on the default branch.

## Old FAQ schema mismatches (FAQPage text does not match visible FAQ)

- `/legal-aid` (`app/legal-aid/page.tsx` vs `content/sections/legal-aid.html`)
  - Schema: "I have a job. Should I still apply for criminal legal aid?" / visible: "I have a job. Should I still apply?"
  - Schema: "I own a house. Can I still get criminal legal aid?" / visible: "I own a house. Can I still get legal aid?"
  - "Can I get legal aid for a Direct Access barrister?" answer: schema uses a curly apostrophe in "Advocates’", visible uses a straight one.
- `/legal-aid/eligibility`: "Can I still get help if I am not eligible for legal aid?" answer: schema has straight apostrophe in "Bar's", visible has curly.
- `/police-station-representation`
  - Schema question "How quickly can someone attend?" no longer matches the visible question, and its answer differs.
  - "What does private representation cost?" schema says "before any attendance", visible says "before any work begins".

## Em dashes still on practice pages

- Inquests: situation paragraph.
- Fraud: situation paragraph.
- Drug driving: situation paragraph.

## Legal aid / partner solicitor line still on other pages (removed from practice-area bodies and FAQs 2026-12-19)

- Criminal Defence hero lead: "...and arranges Legal Aid through partner firms."
- Homepage, About, Fees, Private Criminal Defence, Authorised to Conduct Litigation, Direct Access FAQ.
- Insights: criminal-defence-solicitor-vs-barrister-uk, do-i-need-a-solicitor-for-magistrates-court, instructing-a-barrister-directly-for-crown-court-trial, how-long-does-a-crown-court-trial-last, pre-charge-representations, how-to-get-police-to-drop-charges, why-instruct-a-litigation-authorised-barrister-instead-of-a-solicitor.
- "At no cost" wording: Fees page, `/legal-aid` meta description (SERP-locked, needs exact new string), `public/llms.txt`.
- Keep: `/legal-aid` page itself, and the footer asterisk note for the user-requested "Legal Aid can be arranged*" hero line.
