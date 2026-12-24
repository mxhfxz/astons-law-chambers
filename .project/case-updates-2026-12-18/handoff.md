# Handoff → website chat: first case update (`/updates`)

**From:** content chat, 2026-12-18. **Status:** article copy approved by client (user, 18 Dec 17:29). Implementation is website-chat work (CLAUDE.md chat-split rule).

## Request (user, verbatim)

> "The client is happy with this article, show me on localhost using the insights page template, but we will create a new slug for "Updates""

## Build scope

- New section `/updates` + `/updates/[slug]`, reusing the insight article template (`components/insights/InsightArticleView`, `app/insights/[slug]/page.tsx` pattern). No new visual system.
- OOP rule: add the `/updates` route/recipe to `lib/styleguide-spec.ts` + `/styleguide` before or with product code.
- Localhost preview only. No commit / push / deploy without instruction.

## Open items — need the user's exact strings or named unlock (do NOT invent)

| Item | Why blocked |
|---|---|
| Article slug | Not given by user |
| `metaTitle` / `metaDescription` | SERP lock — user must state exact strings |
| `description`, `asideCta` eyebrow/headline, `related` links | Copy lock — not in approved article |
| `/updates` index page H1/lead | Copy lock |
| Schema (`Article` on `/updates/*`) | Schema lock — new URL pattern; needs named `@type` unlock |
| Sitemap / nav inclusion | Not requested |
| Publish date | Not given |

## Approved article copy (character-for-character)

**H1:** Directed Acquittal for an Astons Law Chambers Client on an Encouraging or Assisting Charge

**Lead:** Astons Law Chambers defended a client on a charge of encouraging or assisting crime, and the Crown Court judge directed an acquittal rather than leave the case to the jury.

## The outcome

Ghulam Humayun of Astons Law Chambers was trial advocate in a multi-defendant Crown Court trial. At the close of the prosecution case, the judge directed that the client be acquitted, and the case against the client did not go to the jury.

Directed acquittals are uncommon. In 2025–26, judges directed an acquittal in 249 Crown Court cases prosecuted by the CPS, 0.3% of the CPS's Crown Court case outcomes that year.

The client has agreed to this update. Names and identifying details are withheld at the client's request.

## What an encouraging or assisting charge is

Part 2 of the Serious Crime Act 2007 creates standalone offences of encouraging or assisting crime. They are separate from the offence said to have been encouraged or assisted, and under section 49 a person can commit one whether or not that offence is ever committed.

Multi-defendant cases of this kind carry a risk of guilt by association. When the prosecution presents a single narrative across several people, attention tends to settle on the most serious allegations in the case, even where a defendant is not accused of carrying out the offence itself.

## What the prosecution has to prove

Under section 44, the prosecution must prove that the defendant did an act capable of encouraging or assisting an offence and intended to encourage or assist it. The Act states that intent cannot be inferred merely because encouragement or assistance was a foreseeable consequence of the act.

Under sections 45 and 46, the prosecution must instead prove belief: that the defendant believed the offence would be committed and that the act would encourage or assist it.

## The defence of acting reasonably

Section 50 provides a defence where a person knew, or reasonably believed, that certain circumstances existed and it was reasonable to act as they did in those circumstances. The defendant must prove this defence. The court considers the seriousness of the anticipated offence and any purpose or authority the defendant claims to have been acting under.

## How these cases are tried and sentenced

Under section 55, an offence under section 44 or 45 is tried in the same way as the anticipated offence, and an offence under section 46 is tried only in the Crown Court. Under section 58, the maximum penalty generally follows the anticipated offence. Where that offence carries life imprisonment, as the most serious sexual offences do, the stakes are severe even for a secondary role.

## Why multi-defendant trials take longer

In a multi-defendant trial, each defendant's conduct and state of mind have to be separated from the rest of the indictment. Where digital records and competing recollections cover a long sequence of events, testing each link individually is what drives a trial into multiple weeks.

## What a directed acquittal means

At the close of the prosecution case, the defence may submit that there is no case to answer. CPS guidance states that the submission should be allowed where there is no evidence on which a reasonable jury, properly directed, could convict. The judge then takes the verdict from the jury and directs an acquittal, and the trial ends for that defendant.

## The wait for a Crown Court trial

Ministry of Justice figures for July to September 2026 show a record 83,055 open cases in the Crown Court, with 24,334 open for a year or more. For defendants on bail throughout who pleaded not guilty, the median waiting time was 72.5 weeks, up 14% in a year. For jury trials following a not guilty plea, the median time from charge to completion was 447 days.

The median hearing time for those jury trials was 11.0 hours, rising to 14.0 hours for sexual offences and 16.6 hours for rape. One in four Crown Court trials (25%) did not go ahead on the scheduled date.

## Reporting and anonymity

In England and Wales, anyone charged in a Crown Court case can generally be named in reports of open court proceedings. Between 1976 and 1988, defendants in rape cases also had anonymity, until the Criminal Justice Act 1988 removed it. Complainants in sexual offence cases have lifelong anonymity.

Before charge, the position differs. In *Bloomberg v ZXC* (2022), the Supreme Court held that a person under criminal investigation generally has a reasonable expectation of privacy in information about that investigation.

Reports of the opening of a trial often travel further than reports of the verdict. Clause 1 of the IPSO Editors' Code requires the press to correct significant inaccuracies promptly and with due prominence.

## Claiming costs after an acquittal

A privately funded defendant who is acquitted may be able to recover costs from central funds if the court makes a Defendant's Costs Order. Claims go to the Legal Aid Agency's Criminal Cases Unit within 3 months of the case ending, on form DCO2, or form 5913A where a barrister was instructed through Direct Access.

## Sources (checked 2026-12-18)

- Serious Crime Act 2007 ss.44, 45, 49, 50, 55, 58 — legislation.gov.uk, up to date to 14–18 Dec 2026
- MoJ Criminal court statistics quarterly Jul–Sep 2026, published 10 Dec 2026 (next 25 Mar 2027)
- CPS Annual Report and Accounts 2025–26, Annex B Table 7 (judge directed acquittals 249, 0.3%)
- CPS guidance, Appeals – prosecution rights (submission of no case to answer)
- GOV.UK "Claims paid out of central funds", last updated 27 Nov 2026
- Bloomberg LP v ZXC [2022] UKSC 5
- Sexual Offences (Amendment) Act 1976 s.6; Criminal Justice Act 1988 s.158(5)
