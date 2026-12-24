# Homepage vs locked About voice — audit only (2026-11-22)

**Style SoT:** `content/sections/about.html` (user-locked).  
**Rule:** Suggestions must reuse About’s patterns/words. No agent phrasing. No rewrites until user pastes exact strings.

## About style (extracted)

- Subject: **Astons Law Chambers** (full), or **the practice** / **Ghulam** where About does.
- Geography: **Serving across London, Birmingham, Manchester and other UK cities.**
- Practice: courts named; **Police station representation is provided at any hour…**
- Instruction: **Barristers are usually instructed through a solicitor, however Astons Law Chambers may also be instructed directly… under the Direct Access scheme, meaning a client may instruct without first engaging a solicitor.**
- Offences: **The practice defends individuals accused of a wide variety of offences. Case types accepted can be found in practice areas.**
- Fees pointer: **Indicative fees and how private instruction is arranged are on the fees page.**
- Legal aid: **Where legal aid applies, the case is referred to a partner solicitor firm. See page how legal aid works for more information.**
- Not used on About: we/us/our; “Astons Law” short form; “Operating across”; “Read below”; “Learn more”; “Speak to someone today”; rhetorical “Need help now?”

---

## Hero (`lib/home-hero.ts`)

| Current | vs About | Improve? |
|---------|----------|----------|
| Lead: `Operating across London, Birmingham, Manchester and other UK cities.` | About uses **Serving across…** same cities | Align lead to About’s **Serving across…** sentence (or full About lead if you want brand+devoted in hero) |
| Banner desktop: `Astons Law offers… Call us 24/7…` | Short name + **us**; About never says us | Rebuild from About: full **Astons Law Chambers** + police-station line About already uses (**Police station representation is provided at any hour**) + phone without **us** |
| Eyebrow H1: `Criminal Defence Barrister` | About H1 is **About**; practice is “criminal barristers’ practice devoted to defence work” | Optional: drop barrister-title eyebrow or replace with nothing / a label you invent (agent will not invent) |
| Brand H2: `Astons Law Chambers` | Fits entity-first | Keep |

## Offences grid (`home.html`)

| Current | vs About | Improve? |
|---------|----------|----------|
| H2 `Offences covered` | About: wide variety of offences / practice areas | Closer About echo: point at **Case types accepted can be found in practice areas** as intro instead of only “See all defence work →” |
| Link `See all defence work →` | About says **practice areas** | Prefer **practice areas** wording from About |
| Card CTAs `Learn more` | Not in About lexicon | Sitewide chrome; change only if you unlock a replacement label |
| Card blurbs (short offence lines) | About doesn’t put offence lists in hero; body points to practice areas | Fine as index cards; not About-voice problem |

## What to do now

| Current | vs About | Improve? |
|---------|----------|----------|
| `Three situations the practice is contacted about most…` | Meta / soft | Could drop; About doesn’t narrate “most contacted” |
| Card bodies: heavy **you** (`You have the right…`) | About prefers **a client** / practice-as-subject | Rewrite only with your exact strings; pattern = practice/client third person like About’s instruction paragraph |
| `Free guide:` labels | Not on About | Keep if product; not a voice clash by itself |

## How Direct Access works

| Current | vs About | Improve? |
|---------|----------|----------|
| `…authorised to accept instructions from members of the public under the Bar Standards Board's Public Access scheme. A solicitor is not required for many types of case.` | About’s Direct Access paragraph is fuller (**usually… however… meaning…**) and names **Direct Access** + litigation | Prefer transplanting About Practice paras 2–3 (instruction + legal aid) rather than inventing new home copy |
| Legal aid note: `…through partner solicitor firms rather than directly from Astons Law Chambers.` | About: **referred to a partner solicitor firm. See page how legal aid works for more information.** | Use About’s legal-aid sentence + link |

## Fees

| Current | vs About | Improve? |
|---------|----------|----------|
| H2 `Fees are quoted in writing before work begins` | About fees pointer is quieter | Optional H2 soften; body can match About: **Indicative fees and how private instruction is arranged are on the fees page.** |
| Body about client-care letter | Consistent with practice; About doesn’t spell client-care on About page | Keep ranges; intro can stay if you like — not forced |

## Booking module

| Current | vs About | Improve? |
|---------|----------|----------|
| `A short call with the barrister, scheduled for when it suits.` | Soft / brochure | Needs your exact replacement; About has no booking H2 |
| `Need help now?` | Rhetorical; banned pattern vs About | Replace with declarative (you supply) |
| `Direct with the barrister.` | Fragments | Full sentences in About style if kept |
| Repeated `call 07922… now` | About doesn’t stack Call in every block | One police/call beat is enough sitewide |

## Final strip

| Current | vs About | Improve? |
|---------|----------|----------|
| `Speak to someone today` | Marketing; not About | Supply exact H2 if changing |
| `Available 24/7 for police station representation…` | Closer to About’s police-station fact | Prefer About’s **Police station representation is provided at any hour** if aligning |

---

## Highest-value alignment (still requires your exact unlocks)

1. Hero lead **Operating** → About’s **Serving across…**
2. Urgency banner: kill **Astons Law** / **us**; use **Astons Law Chambers** + About police-station wording
3. Direct Access + legal aid blocks: paste About Practice instruction/legal-aid sentences
4. Final strip H2 / booking “Need help now?” — replace only with strings you write

**Do not ship** until user pastes exact homepage replacement strings.

## Decision 2026-11-22

User: leave homepage as is — About/home differences are fine. No homepage copy changes from this audit.
