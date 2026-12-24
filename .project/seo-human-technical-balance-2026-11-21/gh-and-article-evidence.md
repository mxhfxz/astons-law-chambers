# Evidence pack — Ghulam deepen + high-intent article

**Role:** Verify against Mahfuz’s rules + goal (more leads/calls, path toward ~20/week).  
**Not:** Agent decisions, task lists, or “fail because it isn’t the whole path.”  
**Sources:** GSC 3mo export (2026-11-21), Vercel Web Analytics (alc-staging, ~24 Oct–21 Nov 2026), live `/about` + content inventory.  
**Date:** 2026-11-21.  
**Also:** Gemini strategy stress-test in `gemini-strategy-stress-test.md` (supports GH + procedural high-intent articles; rejects paste of motoring-first / anti-custody / DA title stacks onto Astons).

---

## Goal filter (yours)

Anything that can **plausibly add contacts over time** as part of the stack is in scope.  
Does not need to deliver +8 contacts alone.

---

## A. Ghulam / About deepen

### What exists today (`content/sections/about.html`)

- Short Background: practice of Ghulam Humayun; defence + CPS prosecution; solicitor 2007 → Bar; Direct Access + Litigation Certificate.
- Credentials list (BSB, DA, Litigation, solicitor 2007, CPS).
- Practice / geography / address / regulation + BSB register link.
- Aside: Call / WhatsApp / Book (tracked).

Deeper solicitor→Bar / duty rota narrative already lives more on **`/authorised-to-conduct-litigation`**, not on `/about`.

### Measured behaviour

| Signal | Number | Source |
|--------|--------|--------|
| GSC `/about` | 20 clicks / 814 impr / **2.46% CTR** / pos ~21 | Pages.csv 3mo |
| Query `ghulam humayun` | 3 clicks / 35 impr / **8.57% CTR** / pos ~3.7 | Queries.csv |
| Name/brand query bucket (`ghulam`/`humayun`/`astons`/…) | **18 attributed clicks** in top-1000 export | Queries.csv |
| Vercel `/about` ~28d | **32 visitors**, 42 pageviews | pageviews |
| Vercel `/about` contacts ~28d | **1 `call_click`** | events by path |
| Vercel `/` contacts ~28d | call 6 · WA 3 · form 4 uniques | events by path |

### Stress test vs your rules

| Rule / constraint | Fit |
|-------------------|-----|
| Goal: more calls/leads | **Supports** — `/about` already produces a tracked call; name search CTR is high |
| Copy lock | New strings need **your exact unlock** |
| No practitioner portrait | Still forbidden |
| Entity-first / minimise Ghulam in body | **Tension** — deepen on `/about` (Person page) keeps GH concentrated; sitewide GH spray would fight the written invariant. Your call if About is the exception. |
| No fabricated facts | Inn, year of call, case outcomes, partners — only if you confirm |
| Recrawl / refresh risk | **Low** if same URL `/about`, additive copy only |

### Verification result

**Confirmed as a valid part of 5→20:** deepening Ghulam on `/about` matches name-search behaviour, existing About traffic, and at least one measured call from that path.  
**Not confirmed:** how many extra weekly contacts — no A/B; absolute name search volume is still small (~35 impr / 3mo for exact `ghulam humayun`).

---

## B. High-intent article

### What already works (precedent)

| URL | GSC 3mo | Vercel ~28d visitors | Contact events on that path (~28d) |
|-----|---------|----------------------|--------------------------------------|
| `/guides/first-24-hours-after-arrest` | **38 clicks** / 4944 impr / 0.77% | **51 visitors** | **none recorded on this path** |
| `/insights/released-under-investigation-…` | 11 clicks / 671 / 1.64% | 13 visitors | none on path |
| `/insights/first-hearing-magistrates-court` | 5 / 212 / 2.36% | 5 visitors | none on path |
| `/guides/…voluntary-police-interview` | 1 / 213 | 5 visitors | none |
| `/insights/no-comment-police-interview` | 0 / 113 | 9 visitors | none |

**Reading:** High-intent content **can** win Search visits (first-24h is #2 content URL by visitors after home). In this window, **tracked contacts fire mostly on `/`**, then about/contact/direct-access/timescales — not on the guide URL itself. So an article is still part of the funnel (attention → site → Call elsewhere or later), not a guaranteed on-page call factory unless the piece is built that way and people convert there.

First-24h guide **does** include Call CTAs in the HTML; path-level analytics still show contacts on `/`. Possible causes: users navigate home to call, call from sticky/header attributed to another path, or low convert-on-guide rate.

### GSC demand pockets (3mo query export) — stress on topics

| Bucket | Impr | Clicks | Notes for article choice |
|--------|------|--------|---------------------------|
| name_brand | 669 | **18** | Supports GH/About more than a new article |
| drugs | 5288 | 0 | Volume; 0 clicks — often solicitor/US-ish; **weak click proof** |
| violence | 3886 | 0 | Same |
| arrest_custody | 1637 | 0 | Heavy **“police station solicitors”** framing |
| bail | 1215 | 0 | Solicitor-framed |
| charge_court | 1283 | **1** | “how long does a trial last…” — overlaps **timescales** |
| fees_cost | 428 | 1 | `/fees` already exists |
| direct_access / barrister strings | scattered | **0** in named rows | e.g. `criminal defence barrister london` 45 impr pos ~4.3 **0 clicks** — visible, not converting yet |
| interview | 192 | 0 | Soft; voluntary guide already weak |

### Article candidate stress tests (evidence only)

| Candidate direction | Evidence for | Evidence against |
|---------------------|--------------|------------------|
| **Extend “first 24 hours / just arrested” cluster** (new angle, not duplicate) | Proven visit+click URL class on this site | Diminishing returns if too similar to existing guide |
| **RUI / investigation next steps** | RUI insight already clicks (11) + visits | Already have a URL — new piece must not cannibalise without being sharper |
| **First hearing / plea / PTPH timing** | First-hearing insight clicks; GSC “how long…” / plea queries | `/timescales` already ranks; risk of overlap |
| **Police station “what happens / who to call” without pretending to be a solicitor firm** | Arrest/custody impr exist; goal is calls | GSC strings are solicitor-shaped; **0 clicks** today — highest risk of writing into a SERP you lose |
| **Direct Access / instruct a barrister without solicitor** | Matches product; some barrister-query impr | Low volume; 0 clicks so far on those strings |
| **Drugs / violence offence explainers** | Huge impr on PA-adjacent queries | **0 clicks**; thin PA pages already dead in GSC — high fail risk as “CRO article” |

### Verification result

**Confirmed as a valid part of 5→20:** a **new high-intent article in the class that already works here** (arrest aftermath / RUI / first hearing — situation + next step + Call), because first-24h proves this site can earn visits from that pattern.  
**Reject as “any article”:** offence-brochure or solicitor-SERP clones (drugs/violence/police station solicitors) — your GSC shows volume without clicks.  
**Open:** exact topic string — needs your pick; evidence above ranks clusters.

---

## C. Both together (your idea)

| Claim | Verdict |
|-------|---------|
| GH deepen + high-intent article are **part of** moving toward more contacts | **Confirmed** |
| They must each single-handedly hit 20/week or they’re worthless | **Rejected** (bad rule; dropped) |
| Order / timing vs Call readout | **Your decision** — agent does not assign a week plan |
| Copy | Both need **exact unlocked text** under project copy lock |
| OOP / styleguide | Compose existing page + guide/insight recipes; no invented skins |

---

## D. Project-rule checklist (for when you unlock copy)

- Exact new copy from you (or client) before ship.  
- No portrait.  
- No fake Inn/call/outcomes.  
- 🚩 operational claims (24/7, first call free, etc.) flagged before file write.  
- Prefer GH depth on `/about`; article authored as Ghulam (insights already default `DEFAULT_AUTHOR = 'Ghulam Humayun'`).  
- Article: same Call/WA patterns as working templates — not a CTA-free essay.

---

## E. What this pack does **not** do

- Does not tell you what to do this week.  
- Does not invent the article H1 or About paragraphs.  
- Does not re-argue paid / GBP / DAP.
