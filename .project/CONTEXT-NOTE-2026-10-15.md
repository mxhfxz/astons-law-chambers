# Context note — 2026-10-15

**Read this first if the prior chat hit context limits.**

## Live (already on production)

Commit `414f70c` on `main` (no AI co-author trailer):

- Address sitewide → `167–169 Great Portland Street, 5th Floor, London, W1W 5PF` (+ schema geo)
- Appeals offering withdrawn: page gone; **301/308** `/practice-areas/appeals` → `/practice-areas/criminal-defence`
- Removed from nav, home, fees, JSON-LD, related links; sitemap excludes Appeals
- IndexNow for that push succeeded
- Informational Appeals rows kept on `/timescales` + Legal Aid table (not sold as a service)

## Local / uncommitted (Timescales SEO transfer — do not lose)

Plan implemented; **not pushed**. 7 dirty files:

| File | Change |
|------|--------|
| `content/sections/police-station.html` | Stage `<dl>` + mid Call/WhatsApp |
| `content/sections/fees.html` | Fee-stage `<dl>` + mid Call/WhatsApp |
| `content/sections/timescales.html` | Mid links → police-station / fees / contact + CTAs |
| `content/sections/direct-access.html` | Instruction steps as `<dl>` + CTAs; no “appeals” in how-long line |
| `lib/render-practice-area.ts` | Criminal-defence compact Mag/Crown timescales table + CTAs |
| `app/police-station-representation/page.tsx` | FAQPage JSON-LD synced to visible FAQ |
| `app/timescales/page.tsx` | Meta description drops “Appeals” |

**Copy rule:** new grids restructure **existing** on-site strings only. No invented fee/duration claims.

## Hard rules still in force

- Penpot existing pages = reference only, not design source
- Copy read-only unless user gives exact new text
- No practitioner portraits; conversion via `lib/contact.ts` numbers only

## Next actions for a new session

1. Preview the 5 URLs below on localhost
2. If OK → commit (strip any Cursor Co-authored-by) + push `main`
3. Optional: paste GSC top queries for `/timescales` to refine SEO further
4. Homepage left out of this transfer on purpose (hero budget)

## Preview checklist

- `/police-station-representation` — stage grid under “What police station support covers”
- `/fees` — stage grid under “What sets the fee for your case”
- `/timescales` — mid-page links + Call/WhatsApp after stage tables
- `/direct-access` — “What happens on instruction” as grid
- `/practice-areas/criminal-defence` — Mag/Crown timescales block (no Appeals) + CTAs
