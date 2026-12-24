# Sexual Offences Cluster — Proposed Drafts (Correction Pass)

**Date:** 18 December 2026 (correction pass on the 19 December draft)  
**Status:** PROPOSAL ONLY. Nothing is unlocked until the user approves exact strings.  
**Rules applied:** `.project/NEW-PAGE-PLAYBOOK.md` (section 3 adversarial audit), `CLAUDE.md`, `prose-rewrite-task.md`, `about-voice-lock-25br.md`, `NO-LAZY-PAGE-FORMULAE.md`, `page-hero-and-trust-ia.mdc`, `serp-copy-lock.mdc`, `schema-minimal.mdc`, `research-currency-2026.mdc`, `URL-SLUG-RULES.md`, avoid-ai-writing skill.  
**Sources:** `findings.md` sections 1 and 4.

**What changed in this pass:**
- Historic time limit hedged ("with a narrow exception under older law").
- Legal aid FAQ: "at no cost to you" removed; means test and Crown Court contributions stated.
- Sexual assault jury election hedged with "At present" (Courts and Tribunals Bill clause 1 removed by the Lords on 1 Dec 2026; Bill is back in the Commons).
- All sentencing ranges, starting points and maxima removed from rape, sexual assault and indecent images (client decision).
- Five hero leads rewritten from each page's own content; no two share a sentence skeleton.
- Five meta descriptions rewritten with page-specific CTAs; all counted by script.
- `policeStation` dropped on all five pages (fragments, and not rendered).
- Repetition removed: advice before interview appears once per page; each FAQ and context block has a job not done elsewhere on the same page.
- Parent "Offences covered" link list removed.
- Intensifiers and poor English removed.
- Short `process` / `actions` arrays supplied on every page (type requires them; not rendered when the prose fields exist).

---

## 1. Parent page: `sexual-offences` (`/practice-areas/sexual-offences`)

- **heroHeading (H1):** `Sexual Offences Defence Lawyers` *(unchanged)*
- **heroLead:** `For anyone facing a recent or historic sexual offence allegation, Astons Law Chambers can be instructed directly on a suitable private case, from the first contact with police to the end of any trial.`
- **heroLocationPill:** `London and UK`
- **metaTitle:** `Sexual Offences Defence Lawyers in London` *(unchanged)*
- **metaDescription:** `Astons Law Chambers defends recent and historic sexual offence allegations on suitable Direct Access cases. Call 07922 247 999 or email info@astonslaw.com.` *(155 characters)*
- **kicker:** `Sexual Offences`
- **cardSummary:** `Defence for recent and historic sexual offence allegations, pre-charge to trial.` *(80 characters, unchanged)*

### definition
Sexual offence allegations cover a wide range of charges under the Sexual Offences Act 2003 and earlier legislation. Indictable-only offences, such as rape, can only be tried in the Crown Court. Either-way offences, including sexual assault and indecent images offences, may be tried in the Magistrates' Court or the Crown Court.

### situation
An allegation can affect employment and family life long before any charging decision is made. Police investigations may run for months while devices are examined and witnesses are interviewed.

### detailSections

#### Heading: Notification requirements
- **Paragraph 1:** A conviction or caution for a listed sexual offence may trigger notification requirements under Part 2 of the Sexual Offences Act 2003.

### processHeading
`How a sexual offence investigation proceeds`

### processProse
- `A suspect may be arrested or invited to attend a voluntary interview under caution. Police may impose pre-charge bail conditions or release a person under investigation while enquiries continue.`
- `Where a case reaches trial, courts may allow a complainant to give evidence using special measures such as a screen or video link.`

### process (short array, not rendered)
- `Arrest or voluntary interview under caution`
- `Pre-charge bail or release under investigation`
- `Special measures for the complainant at trial`

### actionsHeading
`How the defence is prepared`

### actionsProse
- `Preparation starts with the police interview under caution, where disclosure is reviewed and advice is given on how to respond to questions. Where bail conditions are disproportionate, representations may be made to vary them.`
- `If the investigation continues, the defence examines digital records and third-party material alongside the complainant's account. Where consent is in issue, the prosecution would have to prove that the complainant did not consent and that the defendant did not reasonably believe they consented.`

### actions (short array, not rendered)
- `Disclosure review and advice before interview`
- `Representations on bail conditions`
- `Review of digital and third-party material`

### faqs
- **Q:** `Is a voluntary police interview less serious than an arrest?`
  **A:** `No. A voluntary interview is conducted under caution, and anything said may be used as evidence in the same way as in an interview after arrest.`
- **Q:** `What is a Sexual Harm Prevention Order?`
  **A:** `It is a court order that may be imposed on conviction for a listed offence where the court is satisfied it is necessary to protect the public from sexual harm. It can restrict internet use or contact with specified people. Its terms can be contested, and any restrictions must be proportionate.`
- **Q:** `Is legal aid available for sexual offences?`
  **A:** `Astons Law Chambers is not a legal aid contract holder. Where legal aid applies, it is arranged through a partner solicitor firm. Criminal legal aid is means-tested, and in the Crown Court a defendant who qualifies may still have to pay contributions from income or capital.`

### context
- **eyebrow:** `Anonymity`
- **title:** `The complainant is anonymous for life. The accused is not.`
- **body:** `Under section 1 of the Sexual Offences (Amendment) Act 1992, a complainant has lifelong anonymity from the moment an allegation is made. An adult defendant has no automatic statutory anonymity once charged.`

### policeStation
Dropped (not rendered; previous value was a sentence fragment).

### showInstructBlock
`true`

### related
`['criminal-defence', 'youth-crimes']`

### 🚩 Flags
- **Legal aid FAQ (operational claim):** *"Astons Law Chambers is not a legal aid contract holder. Where legal aid applies, it is arranged through a partner solicitor firm."* — **Clears when:** user confirms the partner-firm arrangement is still accurate. The means-test sentence is verified (GOV.UK, last updated 3 Feb 2025).
- **First-call confidentiality (operational claim):** still removed until the user confirms wording.
- **Hero service wording:** *"can be instructed directly on a suitable private case"* — **Clears when:** user approves the exact string.
- **Voluntary interview FAQ:** general statement that interview answers are admissible whether or not the suspect was arrested. Taken from PACE Code C practice, not re-fetched this pass. — **Clears when:** user approves, or asks for a Code C stamp.

### Schema pattern
- Existing pattern: `BreadcrumbList` + `Service` (+ `FAQPage` only if the 3 FAQs above are visible and match character for character). No new `@type`.

---

## 2. Sub-page: `sexual-offences/rape` (`/practice-areas/sexual-offences/rape`)

- **heroHeading (H1):** `Rape Defence Lawyers`
- **heroLead:** `A rape allegation, and the police investigation and Crown Court case that may follow, can be defended by Astons Law Chambers through Direct Access on a suitable private case.`
- **heroLocationPill:** `London and UK`
- **metaTitle:** `Rape Defence Lawyers in London`
- **metaDescription:** `Rape charges are tried only in the Crown Court. To ask whether Astons Law Chambers can defend the charge, call 07922 247 999 or email info@astonslaw.com.` *(153 characters)*
- **kicker:** `Sexual Offences`
- **cardSummary:** `Indictable-only rape allegations. Police interview, pre-charge advice and trial.` *(80 characters, unchanged)*

### definition
Under section 1 of the Sexual Offences Act 2003, rape is committed where a person intentionally penetrates another person's vagina, anus, or mouth with their penis, the other person does not consent, and the accused does not reasonably believe they consent. Rape is an indictable-only offence, so any trial takes place in the Crown Court.

### situation
A rape allegation usually begins with an arrest or a request to attend a police interview under caution. Phones and other devices may be seized, and pre-charge bail conditions may restrict where a person can live or who they can contact while the investigation continues.

### detailSections

#### Heading: Consent and reasonable belief
- **Paragraph 1:** Under section 74 of the Sexual Offences Act 2003, a person consents if they agree by choice and have the freedom and capacity to make that choice. Whether a belief in consent was reasonable is assessed having regard to all the circumstances, including any steps the accused took to check whether the other person consented.
- **Paragraph 2:** Sections 75 and 76 of the Act set out evidential and conclusive presumptions that may apply in specific situations, such as where violence was used or the complainant was asleep or unconscious.

### processHeading
`How a rape case proceeds`

### processProse
- `Following interview under caution, the police investigate and refer the file to the Crown Prosecution Service for a charging decision. Investigations may take many months while digital material and witness accounts are reviewed.`
- `If charged, the defendant makes a brief first appearance in the Magistrates' Court before the case is sent to the Crown Court. A trial is heard before a judge and jury.`

### process (short array, not rendered)
- `Interview under caution and police investigation`
- `CPS charging decision`
- `First appearance in the Magistrates' Court, then Crown Court trial`

### actionsHeading
`What the defence examines`

### actionsProse
- `The defence reviews the prosecution case in detail, including the complainant's video-recorded interview and digital messages around the alleged incident. Where relevant third-party records exist, disclosure may be sought through the proper process.`
- `Where the evidence does not meet the CPS charging test, the defence may make written pre-charge representations to the police and CPS.`

### actions (short array, not rendered)
- `Review of the complainant's recorded interview and messages`
- `Third-party disclosure requests`
- `Pre-charge representations`

### faqs
- **Q:** `Should legal advice be taken before a rape interview?`
  **A:** `An interview under caution is recorded and may be played at trial. Advice beforehand allows police disclosure to be reviewed and a decision to be made on how to answer questions.`
- **Q:** `Can the complainant's sexual history be raised at trial?`
  **A:** `Only with the court's permission. The defence must make a formal application, and the court allows questions or evidence about previous sexual behaviour only in limited circumstances set by statute.`
- **Q:** `Does a defendant have anonymity in a rape case?`
  **A:** `An adult defendant has no automatic statutory anonymity once charged. Under section 1 of the Sexual Offences (Amendment) Act 1992, the complainant has lifelong anonymity from the moment an allegation is made.`

### context
Dropped. The previous context repeated the pre-charge representations point from `actionsProse`, and no other point needs a callout on this page.

### policeStation
Dropped (not rendered; previous value was a sentence fragment).

### showInstructBlock
`true`

### related
`['sexual-offences', 'sexual-assault', 'historic-allegations']`

### 🚩 Flags
- **Sexual history FAQ:** restriction on previous sexual behaviour evidence (Youth Justice and Criminal Evidence Act 1999 s.41) is stated without a section number and was not re-fetched this pass. — **Clears when:** user approves, or asks for a legislation.gov.uk stamp.

### Schema pattern
- Existing pattern: `BreadcrumbList` + `Service` (+ `FAQPage` only if the 3 visible FAQs match character for character). No new `@type`.

---

## 3. Sub-page: `sexual-offences/sexual-assault` (`/practice-areas/sexual-offences/sexual-assault`)

- **heroHeading (H1):** `Sexual Assault Defence Lawyers`
- **heroLead:** `When a sexual assault allegation turns on conflicting accounts of the same event, Astons Law Chambers can test that evidence on a suitable private Direct Access case.`
- **heroLocationPill:** `London and UK`
- **metaTitle:** `Sexual Assault Defence Lawyers in London`
- **metaDescription:** `A sexual assault charge may stay in the Magistrates' Court or go to the Crown Court. To discuss the allegation, call Astons Law Chambers on 07922 247 999.` *(154 characters; email omitted because it does not fit)*
- **kicker:** `Sexual Offences`
- **cardSummary:** `Either-way sexual assault allegations in the Magistrates' and Crown Court.` *(74 characters, unchanged)*

### definition
Under section 3 of the Sexual Offences Act 2003, sexual assault is committed where a person intentionally touches another person, the touching is sexual, the other person does not consent, and the accused does not reasonably believe they consent. The touching can be with any part of the body or with an object.

### situation
Police may arrest a suspect at the scene or invite them to a voluntary interview under caution later. Pre-charge bail conditions may restrict contact with colleagues or family members while enquiries continue.

### detailSections

#### Heading: Where the case is heard
- **Paragraph 1:** Sexual assault is an either-way offence. If charged, the case starts in the Magistrates' Court, which decides whether the allegation is suitable to be tried there or must be sent to the Crown Court. At present, where the magistrates accept jurisdiction, a defendant can still elect trial by jury in the Crown Court.

### processHeading
`How a sexual assault case proceeds`

### processProse
- `After an interview under caution, the police gather available CCTV and witness statements before deciding whether to refer the case to the CPS. The CPS then decides whether there is enough evidence to charge.`

### process (short array, not rendered)
- `Interview under caution`
- `Police gather CCTV and witness statements`
- `CPS charging decision`

### actionsHeading
`What the defence examines`

### actionsProse
- `The defence examines whether the alleged touching took place and whether it was intentional and sexual. It also tests whether the complainant consented or the accused reasonably believed they consented.`
- `CCTV footage and contemporaneous messages are often central to testing an account and may be lost if not preserved early. Where appropriate, the defence makes pre-charge representations to the police or CPS.`

### actions (short array, not rendered)
- `Testing each element of the offence`
- `Early preservation of CCTV and messages`
- `Pre-charge representations`

### faqs
- **Q:** `Does touching over clothing count as sexual assault?`
  **A:** `Yes. Under the Sexual Offences Act 2003, touching includes touching through clothing, provided the prosecution can prove the other elements of the offence.`
- **Q:** `Is legal advice needed before a voluntary interview about sexual assault?`
  **A:** `The interview is often the first time a suspect gives an account of the disputed event, and it is recorded under caution. Reviewing police disclosure beforehand shows what is alleged and what evidence officers say they hold.`

### context
- **eyebrow:** `Notification`
- **title:** `A conviction may bring notification requirements.`
- **body:** `Depending on the sentence and the ages of the defendant and the complainant, a conviction for sexual assault may trigger notification requirements under Part 2 of the Sexual Offences Act 2003.`

### policeStation
Dropped (not rendered; previous value was a sentence fragment).

### showInstructBlock
`true`

### related
`['sexual-offences', 'rape', 'historic-allegations']`

### 🚩 Flags
- **Jury election:** "At present" depends on the Courts and Tribunals Bill (bills.parliament.uk, last updated 17 Dec 2026). If the Commons reinstates clause 1 and the Bill passes, this sentence must be revisited before or at commencement.
- **Voluntary interview FAQ:** "officers say they hold" describes pre-interview disclosure in general terms; not re-fetched from PACE Code C this pass. — **Clears when:** user approves.

### Schema pattern
- Existing pattern: `BreadcrumbList` + `Service` (+ `FAQPage` only if the 2 visible FAQs match character for character). No new `@type`.

---

## 4. Sub-page: `sexual-offences/indecent-images` (`/practice-areas/sexual-offences/indecent-images`)

- **heroHeading (H1):** `Indecent Images Defence Lawyers`
- **heroLead:** `Indecent images investigations often begin with a police search and the seizure of devices, and Astons Law Chambers can take on a suitable private Direct Access case from that point to any court hearing.`
- **heroLocationPill:** `London and UK`
- **metaTitle:** `Indecent Images Defence Lawyers in London`
- **metaDescription:** `After devices are seized in an indecent images case, Astons Law Chambers can review the forensic evidence. Call 07922 247 999 or email info@astonslaw.com.` *(154 characters)*
- **kicker:** `Sexual Offences`
- **cardSummary:** `Indecent images allegations. Device seizures, forensic review and court defence.` *(80 characters, unchanged)*

### definition
Indecent images offences cover taking, making, distributing, showing, or possessing indecent photographs or pseudo-photographs of a child under 18. The main offences sit under section 1 of the Protection of Children Act 1978 and section 160 of the Criminal Justice Act 1988. Both are triable either way.

### situation
Forensic examination of seized devices may take many months. During that time a person may be on bail with restrictions on internet use or contact with children.

### detailSections

#### Heading: What making and possession mean
- **Paragraph 1:** In law, "making" is interpreted broadly and may include downloading an image or opening an attachment, even if the file was later deleted. "Possession" requires that the images were within a person's custody or control and that they knew they possessed them.
- **Paragraph 2:** Statutory defences exist under section 1(4) of the 1978 Act and section 160(2) of the 1988 Act, including where a person had not seen the images and had no cause to suspect they were indecent, or where an image was unsolicited and not kept for an unreasonable time.

#### Heading: How the guideline sorts images
- **Paragraph 1:** The Sentencing Council guideline (last updated 5 October 2026) places images in one of three categories according to the activity shown, with Category A the most serious. Simple downloading is treated as possession for sentencing purposes. From 29 June 2026, grooming is a statutory aggravating factor where it applies.

### processHeading
`How an indecent images investigation proceeds`

### processProse
- `After devices are seized, police may hold an initial interview under caution. Suspects are often released on bail or under investigation while forensic examination is completed, with a further interview once reports are ready.`
- `If charged, the case starts in the Magistrates' Court and may remain there or be sent to the Crown Court depending on the category and alleged conduct.`

### process (short array, not rendered)
- `Device seizure and initial interview`
- `Bail or release under investigation during forensic examination`
- `Further interview, then Magistrates' Court or Crown Court`

### actionsHeading
`What the defence examines`

### actionsProse
- `The defence reviews the forensic report, including file paths and who used each device. Attribution needs close attention where a device or network was shared.`
- `Where a conviction or guilty plea occurs, the defence addresses the categorisation of images and the scope of any proposed Sexual Harm Prevention Order so that restrictions on work or devices are proportionate.`

### actions (short array, not rendered)
- `Review of the forensic report and attribution`
- `Categorisation of images`
- `Scope of any Sexual Harm Prevention Order`

### faqs
- **Q:** `Should legal advice be taken before an indecent images interview?`
  **A:** `Anything said in interview may later be compared with what the forensic examination finds. Advice beforehand allows police disclosure to be reviewed before any questions are answered.`
- **Q:** `Can a person be charged if images were deleted or in a cache?`
  **A:** `The prosecution would have to prove knowledge and, for possession, custody or control. Deleted or cached files raise technical questions that a defence forensic review can examine.`

### context
Dropped. The previous context repeated the device evidence point from `actionsProse`, and no other point needs a callout on this page.

### policeStation
Dropped (not rendered; previous value was a sentence fragment).

### showInstructBlock
`true`

### related
`['sexual-offences', 'sexual-assault', 'criminal-defence']`

### 🚩 Flags
- **"Suspects are often released on bail or under investigation":** general police practice, carried over from the previous draft, not tied to a primary source. — **Clears when:** user approves, or asks for it to be cut.

### Schema pattern
- Existing pattern: `BreadcrumbList` + `Service` (+ `FAQPage` only if the 2 visible FAQs match character for character). No new `@type`.

---

## 5. Sub-page: `sexual-offences/historic-allegations` (`/practice-areas/sexual-offences/historic-allegations`)

- **heroHeading (H1):** `Historic Sexual Offence Defence Lawyers`
- **heroLead:** `Astons Law Chambers defends suitable private Direct Access cases where the sexual offence alleged is said to have happened years or decades ago.`
- **heroLocationPill:** `London and UK`
- **metaTitle:** `Historic Sexual Offence Defence Lawyers in London`
- **metaDescription:** `For a sexual offence said to have happened years ago, contact Astons Law Chambers on 07922 247 999 or at info@astonslaw.com to discuss the allegation.` *(150 characters)*
- **kicker:** `Sexual Offences`
- **cardSummary:** `Non-recent sexual offence allegations. Voluntary interviews and Crown Court.` *(76 characters, unchanged)*

### definition
Historic (or non-recent) sexual offence allegations are complaints about conduct said to have taken place years or decades earlier. Under section 127(2) of the Magistrates' Courts Act 1980, there is no general statutory time limit for prosecuting indictable-only or either-way sexual offences in England and Wales, with a narrow exception under older law.

### situation
Because the events are said to have happened long ago, memories may have faded and witnesses or records may no longer exist.

### detailSections

#### Heading: Which law and sentence applies
- **Paragraph 1:** Allegations are charged under the law in force at the time the conduct is said to have occurred. Pre-May 2004 allegations are often charged under the Sexual Offences Act 1956, and later allegations under the Sexual Offences Act 2003.
- **Paragraph 2:** Under the Sentencing Council's historical sexual offences principles, a court sentences under the regime in force today, capped at the maximum sentence available at the date of the alleged offence. Where the accused was under 18 at the time of the alleged offence, courts take as their starting point the sentence likely to have been imposed on a child at that time. Certain historic offences, including rape and indecent assault under the 1956 Act, are excluded from the Sentencing Act 2026 early-release changes.

### processHeading
`How a historic allegation proceeds`

### processProse
- `Police often begin by inviting the suspect to a voluntary interview under caution rather than making an immediate arrest. Disclosure before interview may be brief, and officers may ask detailed questions about events from many years earlier.`
- `After interview, the investigation may continue for months while officers trace witnesses and request historic records before referring the file to the CPS.`

### process (short array, not rendered)
- `Voluntary interview under caution`
- `Police trace witnesses and historic records`
- `File referred to the CPS`

### actionsHeading
`What the defence examines`

### actionsProse
- `The defence examines what documentary evidence still exists, such as employment or medical records, and identifies what material has been lost over time.`
- `Inconsistencies across accounts and the circumstances in which the allegation came to light are assessed closely.`

### actions (short array, not rendered)
- `Surviving documentary evidence`
- `Material lost over time`
- `Inconsistencies and how the allegation came to light`

### faqs
- **Q:** `Is there a time limit for historic sexual offence allegations?`
  **A:** `In England and Wales, there is no general statutory time limit for prosecuting indictable-only or either-way sexual offences, with a narrow exception under older law.`
- **Q:** `What if key witnesses or documents from the time no longer exist?`
  **A:** `The defence identifies missing records and witnesses and assesses how their absence affects the reliability of the prosecution case. In rare cases where a fair trial is no longer possible, the court may be asked to stay proceedings.`

### context
- **eyebrow:** `Voluntary interview`
- **title:** `Dates and details from years ago are hard to recall under questioning.`
- **body:** `Reviewing police disclosure before a voluntary interview under caution reduces the risk of guessing when memory and old records are incomplete.`

### policeStation
Dropped (not rendered; previous value was a sentence fragment).

### showInstructBlock
`true`

### related
`['sexual-offences', 'rape', 'sexual-assault']`

### 🚩 Flags
- **Definition and FAQ 1 overlap:** both carry the hedged time-limit point because the user asked for both to be hedged. The playbook's no-repetition rule would keep it in one place. — **Clears when:** user chooses to keep both, or names which one to cut.

### Schema pattern
- Existing pattern: `BreadcrumbList` + `Service` (+ `FAQPage` only if the 2 visible FAQs match character for character). No new `@type`.
