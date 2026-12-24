// Practice-area content, ported verbatim from the approved prototype
// (preview/index.html PRACTICE_AREAS, 2026-05-17). Criminal-only practice.
// Copy is treated as drafted-from-prototype; client BSB verification pending.

export interface PracticeAreaFaq {
  q: string
  a: string
}

export interface PracticeArea {
  slug: string
  title: string
  /** SEO <title> (the layout template appends " — Astons Law Chambers"). */
  metaTitle: string
  /** SEO meta description, 140–160 chars. */
  metaDescription: string
  kicker: string
  cardSummary: string
  /** Neutral, entity-free "What is [practice area]" definition. Rendered as
   *  the lead paragraph above `situation`. AEO add (T2.2c, 2026-05-21):
   *  LLMs cite clean category definitions. Required so every PA page carries
   *  one. BSB-safe — no statutory section numbers, sentencing figures, or
   *  case citations (feedback_legal_specificity). 🚩 Ghulam sign-off pending. */
  definition: string
  situation: string
  /** Optional support line under the H1 (Hero.copy / fluid-lead). When set,
   *  rendered in the pa-detail hero-lead slot. Plain text — links stay in the
   *  Violent Crimes hardcoded lead unless this field is used instead. */
  heroLead?: string
  /** Optional split H1 main text (falls back to `title`). Keeps breadcrumbs/schema intact. */
  heroHeading?: string
  /** Optional location pill inside the H1 (visually above via CSS order:-1). */
  heroLocationPill?: string
  /** Offences the practice covers that have no page of their own yet, shown as tags under
   *  "Offences we defend in this area". Only list what the client confirms. Names are
   *  Mahfuz's approved text (2026-12-24, .project/sitewide-design-2026-12-24/offence-list-findings.md). */
  alsoCovered?: readonly string[]
  /** Legacy bullet fields. Retained for backward compatibility while pages are
   *  migrated to prose (Option B, 2026-06-06). Rendered only when the matching
   *  `*Prose` field is absent. */
  actions: string[]
  process: string[]
  /** Prose rewrite (Option B, 2026-06-06). When present these replace the
   *  `actions`/`process` lists with flowing paragraphs. `processProse` answers
   *  "how a case proceeds"; `actionsProse` covers how the defence is built.
   *  Each array element is one paragraph. Optional headings override the
   *  generic section headings (needed for inquests, criminal-defence).
   *  Grounded in the Gemini dossier; conceptual only — no statutes, section
   *  numbers, or figures (feedback_legal_specificity, user 2026-06-06). */
  processHeading?: string
  processProse?: string[]
  actionsHeading?: string
  actionsProse?: string[]
  /** Optional mid-page topic sections (same Body section recipe as process/
   *  actions). Use when a page needs more than two H2 chunks for UX flow —
   *  e.g. two distinct legal arguments. Rendered after the context callout.
   *  Unlock 2026-12-08: length is fine when each section has one job. */
  detailSections?: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
  }[]
  /**
   * Optional aside "Related" article/guide links (insights, guides, product
   * pages). Rendered as a separate card under Related areas. Unlock 2026-12-08.
   */
  asideArticles?: { href: string; label: string }[]
  /**
   * When true, inject the “Why Astons Law Chambers” instruct section after
   * actions and before Get in touch / FAQ, and fold the long Direct Access
   * footer into it. Unlock 2026-12-08 (driving CRO).
   */
  showInstructBlock?: boolean
  faqs: PracticeAreaFaq[]
  /** Banned 2026-12-19. Do not set: filling it hijacks the light Get-in-touch
   *  CTA slot with a grey fact card. Put any content into the page sections. */
  context?: { eyebrow: string; title: string; body: string }
  policeStation?: { title: string }
  related: string[]
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'criminal-defence',
    title: 'Criminal Defence',
    // Any criminal offence (Mahfuz, 2026-12-24: "If it's a criminal offence, add it").
    alsoCovered: [
      'Theft',
      'Burglary',
      'Aggravated Burglary',
      'Shoplifting',
      'Handling Stolen Goods',
      'Criminal Damage',
      'Arson',
      'Public Order Offences',
      'Possession of an Offensive Weapon',
      'Firearms Offences',
      'Perverting the Course of Justice',
      'Witness Intimidation',
      'Breach of a Restraining Order',
      'Breach of Bail',
      'Malicious Communications',
      'Computer Misuse',
      'Terrorism Offences',
      'Immigration Offences',
      'Modern Slavery',
      'Animal Cruelty',
    ],
    heroHeading: 'Criminal Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      "Criminal defence representation from the police station to the Magistrates' and Crown Court. Astons Law Chambers accepts direct instructions on suitable private cases and arranges Legal Aid through partner firms.",
    metaTitle: 'Criminal Defence Lawyers in London & UK',
    metaDescription:
      "Serious criminal defence for fraud, drugs, violence, and sexual offences in London. Direct Access available. Call for immediate 24/7 legal support.",
    kicker: 'Criminal Defence',
    cardSummary: 'Representation from investigation through trial. Magistrates’ and Crown Court.',
    definition:
      'Criminal defence is the representation of someone accused of a crime. It starts at the police station and runs through the Magistrates’ Court and, for serious cases, the Crown Court, through to trial.',
    situation:
      'Astons Law Chambers serves as the entity acting as criminal defence support provided by Barrister Ghulam Humayun. Police station support is available at any hour.',
    actions: [
      'Police station representation, at any hour.',
      'Bail applications and contested bail hearings.',
      'Plea advice, disclosure review, and trial preparation.',
      'Trial advocacy and sentencing mitigation.',
    ],
    process: [
      'A short call to understand the allegation, the stage you are at, and any next date in the diary.',
      'A written client-care letter setting out scope, fee, and what happens next — before any work begins.',
      'Preparation: conferences with the client, disclosure review, and case strategy.',
      'Representation at every hearing through to verdict and sentence.',
    ],
    processHeading: 'How a criminal case proceeds',
    processProse: [
      'A criminal case usually begins with an investigation, an arrest, and a police interview. What is said in that interview can shape everything that follows.',
      'After the interview the police take no further action, release you while they continue to investigate, or charge you. A charge means a first hearing at the Magistrates’ Court. Less serious matters are dealt with there; the most serious move to the Crown Court for trial before a jury.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'In a criminal case the prosecution has to prove what it alleges. A defence is built by testing whether it can: examining how the evidence was gathered, how reliable it is, and whether the police followed the rules that apply to them.',
      'Disclosure matters too. The prosecution holds material it does not rely on, and some of it can assist the defence.',
    ],
    faqs: [
      { q: 'Can I instruct a barrister directly?', a: 'Yes. Astons Law Chambers is authorised under the Bar Standards Board Public Access scheme to take instructions directly from members of the public. A solicitor is not required.' },
      { q: 'What if I am at a police station now?', a: 'Police station support can be arranged straight away. You can ask the custody officer to hold the interview until a representative is present.' },
      { q: 'Will I have a criminal record?', a: 'A conviction creates a record on the Police National Computer. A caution does too. Out-of-court disposals — community resolution, fixed penalty, conditional caution — appear on enhanced DBS checks for the periods set by the Rehabilitation of Offenders Act. Whether a matter results in a conviction, caution, out-of-court disposal, or no further action depends on the offence and how the police and CPS exercise their discretion at each stage.' },
      { q: 'Will I have to go to court?', a: 'Some matters are dealt with out of court — community resolution, fixed penalty notice, conditional caution — without any court appearance. Where the matter is charged, the first hearing is in the Magistrates’ Court. Summary offences stay there. Indictable-only offences go to the Crown Court. Either-way offences are allocated to one or the other depending on seriousness.' },
    ],
    policeStation: { title: 'If you or a family member is at a police station, call before the interview.' },
    related: ['violent-crimes', 'drug-offences', 'fraud'],
  },
  {
    slug: 'violent-crimes',
    title: 'Violent Crimes',
    // Client covers all violent crimes (Mahfuz, 2026-12-24). Approved as drafted.
    alsoCovered: [
      'Affray',
      'Violent Disorder',
      'Riot',
      'Assault on an Emergency Worker',
      'Assault by Beating',
      'Wounding with Intent',
      'Threats to Kill',
      'False Imprisonment',
      'Kidnapping',
      'Harassment',
      'Stalking',
      'Manslaughter',
      'Murder',
      'Attempted Murder',
      'Racially Aggravated Assault',
      'Non-Fatal Strangulation',
      'Child Cruelty',
      'Possession of an Offensive Weapon',
    ],
    heroHeading: 'Assault & Violent Crime Lawyers',
    heroLocationPill: 'London and UK',
    metaTitle: 'Assault & Violent Crime Lawyers in London',
    metaDescription:
      'Defence lawyers for assault, ABH, GBH, affray and robbery charges, from police station advice to the Crown Court. Call 07922 247 999.',
    kicker: 'Violent Crimes',
    cardSummary: 'Assault, ABH, GBH, affray, robbery. Police station through trial.',
    definition:
      'Violent crime covers allegations involving violence or the threat of it: assault, actual and grievous bodily harm, affray, and robbery. The less serious are heard in the Magistrates’ Court. The most serious go to the Crown Court.',
    situation:
      'Astons Law Chambers serves as the entity acting as criminal defence support provided by Barrister Ghulam Humayun. Identification, self-defence, and witness account are best framed in the first weeks after charge. Earlier is better.',
    actions: [
      'Assault, ABH and GBH allegations.',
      'Affray and public order matters.',
      'Robbery and aggravated offences.',
      'Self-defence, identification and CCTV challenges.',
    ],
    process: [
      'A short call to identify the allegation, the evidence the police are relying on, and any bail conditions in place.',
      'A written client-care letter setting out scope and fee.',
      'Conference, disclosure review, and a clear view on plea, trial, and witness strategy.',
      'Representation at every hearing through to verdict.',
    ],
    processHeading: 'How an assault case proceeds',
    processProse: [
      'Most violence allegations begin with an arrest and a police interview soon after the incident, while accounts and CCTV are still being gathered. What you say at that stage, including any claim of self-defence, is recorded and used later.',
      'If you are charged, the first hearing is at the Magistrates’ Court. Common assault stays there. Actual bodily harm and grievous bodily harm without intent can be tried there or sent to the Crown Court. Grievous bodily harm with intent, and robbery by an adult, are always sent to the Crown Court, where any trial is before a jury. Bail conditions often forbid contact with the complainant while the case runs.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The prosecution has to prove the force used was unlawful. Where self-defence is raised, the question is whether you honestly believed force was necessary and whether the force was reasonable in the circumstances as you saw them.',
      'Medical evidence, CCTV, and witness accounts are tested closely: what each one actually shows, how an injury was caused, and whether the sequence of events matches the charge. The level of harm alleged is measured against what the medical evidence supports.',
    ],
    faqs: [
      { q: 'I have been arrested but not charged — should I call now?', a: 'Yes. The strongest moment to act is before charge. Decisions taken at the police station shape the rest of the case.' },
      { q: 'Will I get bail?', a: 'Bail turns on the allegation, prior history, and the conditions that can realistically be offered.' },
      { q: 'The complainant is a family member — does that change things?', a: 'Yes. Domestic-related allegations attract specific procedures around protective measures, disclosure, and witness handling. These are addressed at the first conference.' },
      { q: 'Will I go to prison?', a: 'Assault sentencing follows the Sentencing Council guideline for the specific charge. The guideline works on two factors: the harm caused to the victim (level of injury, whether the attack was sustained or repeated, whether the victim was particularly vulnerable) and the culpability (whether a weapon was used, whether the attack was targeted, whether the defendant played a leading role in a group). The combination produces a starting point. Previous convictions, plea timing, and personal mitigation move the sentence within the range. Whether the court crosses the custody threshold — and whether any custodial sentence is suspended — turns on the totality of those factors.' },
      { q: 'I was acting in self-defence — does that matter?', a: 'Yes. Self-defence is a complete defence to most assault charges in England and Wales. It applies where the force used was honestly believed to be necessary and was reasonable in the circumstances as the person believed them to be. The law gives some latitude for the pressure of the moment — the person isn’t expected to have got the level of force exactly right. Whether self-defence runs in a given case turns on the evidence, witness accounts, forensic findings, and the defendant’s own account.' },
    ],
    policeStation: { title: 'In custody for assault, ABH or GBH — speak to the barrister before the interview.' },
    // Sibling links: youth ↔ violent (assault by under-18s); inquests ↔ violent
    // (death from violence); sub-pages for offence subtypes.
    related: ['criminal-defence', 'youth-crimes', 'inquests', 'abh', 'gbh', 'knife-crime', 'domestic-abuse', 'robbery'],
  },
  {
    slug: 'youth-crimes',
    title: 'Youth Crimes',
    // Any criminal offence (Mahfuz, 2026-12-24: "If it's a criminal offence, add it").
    alsoCovered: [
      'Robbery',
      'Knife Possession',
      'Drug Supply',
      'County Lines',
      'Joint Enterprise',
      'Assault',
      'Theft',
      'Burglary',
      'Criminal Damage',
      'Public Order Offences',
      'Sexual Offences',
      'Driving Offences',
      'Breach of a Referral Order',
      'Breach of a Youth Rehabilitation Order',
    ],
    heroHeading: 'Youth Crime Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for under-18s in the Youth Court and Crown Court, from police station interviews with an appropriate adult through to trial.',
    metaTitle: 'Youth Crime Lawyers in London',
    metaDescription:
      "Specialist criminal defence for under-18s. Expert representation in the Youth Court and Crown Court. Protecting young clients' futures.",
    kicker: 'Youth Crimes',
    cardSummary: 'Defence for clients under 18. Youth Court procedure and welfare considerations.',
    definition:
      'Youth crime is a criminal allegation against someone under 18. Most cases are heard in the Youth Court, which has its own procedure and considers the young person’s welfare. The most serious go to the Crown Court.',
    situation:
      'Astons Law Chambers serves as the entity acting as criminal defence support provided by Barrister Ghulam Humayun. The Youth Court runs on its own timetable. Early instruction creates room to prepare to it, not against it.',
    actions: [
      'Youth Court trials and sentencing.',
      'Crown Court representation where the case is allocated up.',
      'Referral orders, youth rehabilitation orders, and detention training orders.',
      'Liaison with the youth offending team where appropriate.',
    ],
    process: [
      'A short call, typically with a parent or guardian on the line alongside the young person.',
      'A written client-care letter setting out scope and fee.',
      'Pre-court conference in a setting suited to the client, with the parent present where helpful.',
      'Representation at every hearing in the Youth Court or, where allocated, the Crown Court.',
    ],
    processHeading: 'How a youth case proceeds',
    processProse: [
      'Many cases involving under-18s are dealt with out of court, through warnings or other disposals meant to keep a child out of the formal system. Where a charge is brought, most are heard in the Youth Court, which sits less formally and expects a parent or guardian to attend.',
      'The most serious allegations, or cases where a young person is charged alongside an adult, can go to the Crown Court. Reporting restrictions usually keep a child’s identity out of the public domain. A parent or guardian can be present when a young person is questioned.',
    ],
    actionsHeading: 'How a young person is defended',
    actionsProse: [
      'Defending a young person starts with making sure they can follow and take part in their own case. The defence checks that the police kept to the extra protections children are entitled to, including the presence of an appropriate adult at the interview.',
      'Where there is neurodivergence or developmental immaturity, the court can be asked for measures that allow a fair hearing. The youth system is built around preventing reoffending, so welfare and the young person’s circumstances weigh heavily in how a case is resolved.',
    ],
    faqs: [
      { q: 'My child has been arrested — what do I do first?', a: 'Police station support can be arranged straight away. The young person is entitled to a parent or guardian present at the interview.' },
      { q: 'Will the case stay in the Youth Court?', a: 'Most youth matters remain in the Youth Court. Some are sent to the Crown Court depending on the allegation and the client’s age.' },
      { q: 'Can a parent instruct on the young person’s behalf?', a: 'A parent or guardian is involved throughout, but the young person remains the client. The first conference is taken with both on the line.' },
    ],
    policeStation: { title: 'If a young person is at a police station, a parent should be on the same call.' },
    related: ['criminal-defence', 'violent-crimes', 'drug-offences'],
  },
  {
    slug: 'driving-offences',
    title: 'Driving Offences',
    // Any criminal offence (Mahfuz, 2026-12-24: "If it's a criminal offence, add it").
    alsoCovered: [
      'Dangerous Driving',
      'Careless Driving',
      'Causing Death by Dangerous Driving',
      'Causing Death by Careless Driving',
      'Causing Serious Injury by Dangerous Driving',
      'Driving While Disqualified',
      'Driving Without Insurance',
      'Driving Without a Licence',
      'Failing to Stop',
      'Failing to Report an Accident',
      'Using a Mobile Phone While Driving',
      'Failing to Identify the Driver',
      'In Charge While Over the Limit',
    ],
    heroHeading: 'Driving Offence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      "Defence for drink driving, drug driving, speeding, and totting-up disqualifications in the Magistrates' Court and Crown Court.",
    metaTitle: 'Driving Offence Lawyers in London',
    metaDescription:
      'Protect your driving licence. Defence for drink driving, drug driving and totting-up bans, including exceptional hardship arguments. Call 07922 247 999.',
    kicker: 'Driving Offences',
    cardSummary: 'Drink/drug driving, totting-up, exceptional hardship. Licence-loss work.',
    definition:
      'Driving offences range from fixed-penalty matters to charges tried in the Crown Court. They include drink and drug driving, speeding, careless and dangerous driving, and losing a licence through totting-up. Many carry penalty points or a disqualification.',
    situation:
      'Astons Law Chambers serves as the entity acting as criminal defence support provided by Barrister Ghulam Humayun. After a short conversation you receive a client-care letter setting out the scope and the fee.',
    actions: [
      'Drink and drug driving defence.',
      'Speeding, careless, and dangerous driving cases.',
      'Totting-up disqualification and exceptional-hardship arguments.',
      'Special-reasons arguments and licence reinstatement.',
    ],
    process: [
      'A short call to identify the offence, the court, and the date set for the hearing.',
      'A written client-care letter setting out scope and fee.',
      'Evidence review, instruction of experts where needed (calibration, procedure, medical).',
      'Representation at the Magistrates’ Court or, where the case is sent up, the Crown Court.',
    ],
    processHeading: 'How a driving case proceeds',
    processProse: [
      'Many motoring matters arrive by post, as a requisition or a single justice notice, with no arrest at all. You enter a plea by post or online, and only a contested case, or one that risks disqualification, needs a hearing. More serious offences begin with a roadside stop and arrest.',
      'Most driving cases are heard in the Magistrates’ Court; dangerous driving and the gravest offences can be sent to the Crown Court. A conviction can mean penalty points, a fine, or a disqualification, and for many drivers the licence is what the case is really about.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The prosecution has to follow the correct procedure, and a defence often turns on whether it did: how a speed or alcohol reading was taken, whether the testing equipment was reliable, and whether the paperwork holds up.',
      'Where the offence is made out, a special reasons argument can sometimes persuade the court not to endorse points or disqualify. Where penalty points would trigger a ban, an exceptional hardship argument can keep a licence, but it has to be supported with real evidence of the consequences.',
    ],
    faqs: [
      { q: 'Can I avoid a ban under totting-up?', a: 'An exceptional-hardship argument is available in some cases. It is not automatic.' },
      { q: 'I’m over the limit — is there any defence?', a: 'There can be, depending on procedure at the roadside and at the station. The disclosure is reviewed before any plea is advised.' },
      { q: 'Will I lose my job if I lose my licence?', a: 'For many clients the answer drives the case. Hardship arguments are built around exactly this kind of personal consequence.' },
    ],
    policeStation: { title: 'Held for drink driving or failure to provide — call before the interview.' },
    related: [
      'criminal-defence',
      'drug-offences',
      'drink-driving',
      'drug-driving',
      'totting-up',
      'exceptional-hardship-special-reasons',
    ],
  },
  {
    slug: 'drug-offences',
    title: 'Drug Offences',
    // Any criminal offence (Mahfuz, 2026-12-24: "If it's a criminal offence, add it").
    alsoCovered: [
      'Possession of a Controlled Drug',
      'Production of a Controlled Drug',
      'Cannabis Cultivation',
      'Importation of Drugs',
      'Exportation of Drugs',
      'Being Concerned in the Supply',
      'Offering to Supply',
      'Conspiracy to Supply',
      'Permitting Premises to Be Used',
      'Possession of Psychoactive Substances',
      'Drug Money Laundering',
    ],
    heroHeading: 'Drug Charge Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for possession, possession with intent to supply (PWITS), supply, conspiracy, and importation charges, from police interview to the Crown Court.',
    metaTitle: 'Drug Charge Lawyers in London',
    metaDescription:
      "Expert criminal defence for drug possession, PWITS, supply, and importation charges. Challenging forensic evidence and police disclosure in London.",
    kicker: 'Drug Offences',
    cardSummary: 'Possession, supply, importation. Forensic and disclosure challenges.',
    definition:
      'Drug offences cover the possession, supply, production, and importation of controlled drugs. Simple possession is usually dealt with in the Magistrates’ Court. Supply, conspiracy, and importation are tried in the Crown Court.',
    situation:
      'Astons Law Chambers serves as the entity acting as criminal defence support provided by Barrister Ghulam Humayun. Drug cases turn on what is in the disclosure schedules and what is missing from them. Early review sets the strategy.',
    actions: [
      'Possession allegations, including with intent to supply.',
      'Supply, conspiracy, and importation cases.',
      'Cultivation and production matters.',
      'Forensic challenges — purity, weight, attribution.',
    ],
    process: [
      'A short call to identify the allegation, the evidence the police are relying on, and any next date.',
      'A written client-care letter setting out scope and fee.',
      'Disclosure review, expert input where the forensics warrant it, and trial strategy.',
      'Representation at the Magistrates’ Court or, more often, the Crown Court.',
    ],
    processHeading: 'How a drug case proceeds',
    processProse: [
      'Drug cases usually begin with a stop and search or a search of a property. Anything seized is sent for forensic analysis, and phones and devices are examined, which can take months. What you say in the police interview about ownership and knowledge matters from the outset.',
      'Simple possession is often dealt with in the Magistrates’ Court. Supply, production, importation, and conspiracy are heard in the Crown Court. Where there is a conviction for a supply offence, the prosecution can also move to take your assets.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'A defence starts with how the evidence was obtained: whether the search was lawful, whether the seized items were handled and recorded properly, and what the forensic analysis actually establishes.',
      'Knowledge and control are central. The prosecution has to prove you knew of the drugs and controlled them, not just that they were nearby. Where supply is alleged, the meaning read into messages, cash, and quantities is open to challenge.',
    ],
    faqs: [
      { q: 'Will my case go to the Crown Court?', a: 'Simple possession often stays in the Magistrates’ Court. Supply, importation, and conspiracy allegations are tried at the Crown Court.' },
      { q: 'Can the forensic evidence be challenged?', a: 'Often, yes. Purity, weight, and attribution to the defendant are all open to challenge. The route depends on the disclosure and what an independent expert says.' },
      { q: 'I’ve been told to expect a long sentence — is that right?', a: 'It is too early to know. Sentence depends on the role accepted, the weight, and personal mitigation.' },
    ],
    policeStation: { title: 'In custody for possession or supply — call before the interview begins.' },
    // Sibling rebalance 2026-05-21: driving-offences adjacency via drug-driving.
    related: ['criminal-defence', 'driving-offences', 'violent-crimes', 'possession-with-intent', 'drug-supply', 'county-lines'],
  },
  {
    slug: 'inquests',
    title: 'Inquests',
    heroHeading: 'Inquest Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      "Representation for families and interested persons at Coroner's Court inquests, from pre-inquest reviews through to the final hearing.",
    metaTitle: 'Inquest Lawyers in London',
    metaDescription:
      "Specialist legal representation for families and interested persons at Coroner's inquests in London. From pre-inquest reviews to the final hearing.",
    kicker: 'Inquests',
    cardSummary: 'Family and interested-person representation. Pre-inquest review through hearing.',
    definition:
      'An inquest is an inquiry in the Coroner’s Court into how someone died. It is not a trial and decides no one’s guilt. A family, or another interested person, can be represented at the pre-inquest review and at the inquest itself.',
    situation:
      'Representation of families and interested persons in the Coroner’s Court — pre-inquest review hearings through to the substantive inquest. The pre-inquest review is where the questions the inquest will examine are decided.',
    actions: [
      'Pre-inquest review hearings and scope arguments.',
      'Examination of witnesses at the substantive inquest.',
      'Article 2 inquest representation.',
      'Disclosure review and documentary preparation.',
    ],
    process: [
      'A short call to identify the type of inquest, the issues, and any next hearing date.',
      'A written client-care letter setting out scope and fee.',
      'Disclosure review and preparation of position, witnesses, and questions.',
      'Representation at the pre-inquest review and the substantive hearing.',
    ],
    processHeading: 'How an inquest works',
    processProse: [
      'An inquest is an inquiry into how someone died. It is held in the Coroner’s Court and is required for deaths that are violent, unnatural, or sudden and unexplained. It does not decide guilt or blame; it establishes the facts.',
      'The coroner usually opens with a post-mortem and gathers information through their officers. A pre-inquest review sets the scope, the witnesses, and the timetable; the inquest itself then follows, where witnesses are questioned and a conclusion is reached. Families can take part throughout as interested persons.',
    ],
    actionsHeading: 'How a family is represented',
    actionsProse: [
      'Representation at an inquest is about getting to the truth of what happened. Acting for a family means examining where care or systems may have failed and questioning witnesses to draw out how the death came about.',
      'Much of the groundwork happens before the hearing, at the pre-inquest review, where the scope of the inquiry is decided. The position taken there shapes what the inquest is able to examine.',
    ],
    faqs: [
      { q: 'Can a family instruct directly?', a: 'Yes. Inquest instructions are accepted under the Direct Access scheme where suitable.' },
      { q: 'What is a pre-inquest review?', a: 'It is the procedural hearing that fixes the scope, witnesses, and timetable for the substantive inquest. Position before the PIR matters.' },    ],
    related: ['criminal-defence', 'violent-crimes'],
  },
  {
    slug: 'fraud',
    title: 'Fraud & Financial Crime Defence',
    // Any criminal offence (Mahfuz, 2026-12-24: "If it's a criminal offence, add it").
    alsoCovered: [
      'Fraud by False Representation',
      'Fraud by Failing to Disclose Information',
      'Fraud by Abuse of Position',
      'Conspiracy to Defraud',
      'Money Laundering',
      'Bribery',
      'Benefit Fraud',
      'Tax Evasion',
      'VAT Fraud',
      'Mortgage Fraud',
      'Insurance Fraud',
      'Possession of Articles for Use in Fraud',
      'Forgery',
      'Theft by an Employee',
      'Insider Dealing',
    ],
    heroHeading: 'Fraud & Financial Crime Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for fraud by false representation, abuse of position, money laundering, and confiscation proceedings, from interview under caution to the Crown Court.',
    metaTitle: 'Fraud & Financial Crime Lawyers in London',
    metaDescription:
      'Direct Access lawyers for fraud, money laundering and financial crime allegations, from interview under caution to the Crown Court.',
    kicker: 'Fraud',
    cardSummary: 'Fraud, false representation, money laundering. Digital evidence. Magistrates’ or Crown Court.',
    definition:
      "Fraud offences involve dishonesty and financial gain: fraud by false representation, fraud by abuse of position, money laundering, and conspiracy to defraud. Most are tried in the Crown Court. The prosecution's case is typically built from digital records and financial transactions.",
    situation:
      'Fraud investigations are often long-running before any arrest or charge. By the time the defendant is interviewed, the prosecution may have months or years of financial records, device data, and communications. Early representation — at interview under caution, or before — determines the first account and how the case can be contested. The defence starts with what those records actually show.',
    actions: [
      'Interview under caution representation — fraud interviews are document-heavy and can be lengthy.',
      'Financial document and bank record analysis.',
      'Digital evidence challenges — device data, email and message extraction, forensic procedure.',
      'Money laundering: knowledge and suspicion arguments.',
      'Abuse of position cases: fiduciary duty and authorisation arguments.',
      'Crown Court trial and confiscation proceedings.',
    ],
    process: [
      'A short call to identify the allegation, the stage of the investigation, and whether an interview is pending.',
      'A written client-care letter setting out scope and fee.',
      "Review of the prosecution's financial evidence, digital materials, and disclosure schedule.",
      'Representation at every hearing through to verdict and, where required, confiscation proceedings.',
    ],
    processHeading: 'How a fraud case proceeds',
    processProse: [
      'Fraud investigations are often long, running for months or years before anyone is charged. By the time of the interview, the prosecution may hold extensive financial records, device data, and communications. Bank accounts and funds can be frozen while the investigation continues.',
      'Most fraud is tried in the Crown Court, where the evidence can run to thousands of pages of documents and forensic accounting. Where there is a conviction, the prosecution can pursue confiscation of assets said to be the proceeds of the offence.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'Fraud turns on dishonesty, judged by what a person actually knew or believed and whether their conduct was dishonest by ordinary standards. A defence works through the documents to test the prosecution’s account of what happened and why.',
      'The volume of material is itself a battleground. Financial flows can be traced and reinterpreted, the meaning put on messages can be challenged, and disclosure has to be pressed so that material assisting the defence comes to light.',
    ],
    faqs: [
      {
        q: 'I have received a letter saying I am under investigation — should I act now?',
        a: 'Yes. The investigation stage is when the prosecution builds its case, and the most important decisions are often made before any interview. Getting advice before you respond protects your position.',
      },
      {
        q: 'What is fraud by false representation?',
        a: 'It is the most common fraud charge. The prosecution has to prove you made a representation you knew was untrue or misleading, dishonestly, intending to make a gain or cause a loss. The money does not have to change hands — the offence is complete once the false representation is made with that intent.',
      },
      {
        q: 'Can digital evidence be challenged?',
        a: 'Yes. How devices and accounts were seized and examined, and what the data actually shows in context, are all open to challenge. Messages and records can read very differently once the full picture is disclosed.',
      },
      {
        q: 'What are confiscation proceedings?',
        a: 'If you are convicted, the prosecution can ask the court to calculate the benefit you are said to have gained and order you to pay it, which can mean selling assets. These proceedings are separate from the trial and are contested on their own evidence.',
      },
      {
        q: 'What is money laundering?',
        a: 'It covers dealing with money or property that is, or is suspected to be, the proceeds of crime. The prosecution usually has to prove you knew or suspected the source, and what counts as knowledge or suspicion is often the heart of the case.',
      },
    ],
    policeStation: {
      title: 'Under caution for fraud — call before the interview. Fraud interviews are document-heavy.',
    },
    related: ['criminal-defence', 'drug-offences'],
  },
  {
    slug: 'sexual-offences',
    title: 'Sexual Offences Defence',
    // Any criminal offence (Mahfuz, 2026-12-24: "If it's a criminal offence, add it").
    alsoCovered: [
      'Assault by Penetration',
      'Sexual Activity with a Child',
      'Causing or Inciting Sexual Activity',
      'Sexual Communication with a Child',
      'Exposure',
      'Voyeurism',
      'Disclosing Private Sexual Images',
      'Possession of Extreme Pornography',
      'Breach of a Sexual Harm Prevention Order',
      'Breach of Notification Requirements',
      'Controlling Prostitution',
      'Trafficking for Sexual Exploitation',
    ],
    heroHeading: 'Sexual Offences Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Astons Law Chambers can be instructed on a suitable private case from the first police contact, because sexual offence investigations can run for months before any charge.',
    metaTitle: 'Sexual Offences Defence Lawyers in London',
    metaDescription:
      'Recent or historic, a sexual offence allegation can be discussed with Astons Law Chambers on 07922 247 999 or at info@astonslaw.com.',
    kicker: 'Sexual Offences',
    cardSummary: 'Defence for recent and historic sexual offence allegations, pre-charge to trial.',
    definition:
      "Sexual offence allegations cover a wide range of charges under the Sexual Offences Act 2003 and earlier legislation. Indictable-only offences, such as rape, can only be tried in the Crown Court. Either-way offences, including sexual assault and indecent images offences, may be tried in the Magistrates' Court or the Crown Court.",
    situation:
      'An allegation can affect employment and family life long before any charging decision is made. Police investigations may run for months while devices are examined and witnesses are interviewed. Under the Sexual Offences (Amendment) Act 1992, a complainant has lifelong anonymity from the moment an allegation is made. An adult defendant has no automatic statutory anonymity once charged.',
    detailSections: [
      {
        heading: 'Notification requirements',
        paragraphs: [
          'A conviction or caution for a listed sexual offence may trigger notification requirements under Part 2 of the Sexual Offences Act 2003.',
        ],
      },
    ],
    processHeading: 'How a sexual offence investigation proceeds',
    processProse: [
      'A suspect may be arrested or invited to attend a voluntary interview under caution. Police may impose pre-charge bail conditions or release a person under investigation while enquiries continue.',
      'Where a case reaches trial, courts may allow a complainant to give evidence using special measures such as a screen or video link.',
    ],
    process: [
      'Arrest or voluntary interview under caution',
      'Pre-charge bail or release under investigation',
      'Special measures for the complainant at trial',
    ],
    actionsHeading: 'How the defence is prepared',
    actionsProse: [
      'Preparation starts with the police interview under caution, where disclosure is reviewed and advice is given on how to respond to questions. Where bail conditions are disproportionate, representations may be made to vary them.',
      "If the investigation continues, the defence examines digital records and third-party material alongside the complainant's account. Where consent is in issue, the prosecution would have to prove that the complainant did not consent and that the defendant did not reasonably believe they consented.",
    ],
    actions: [
      'Disclosure review and advice before interview',
      'Representations on bail conditions',
      'Review of digital and third-party material',
    ],
    faqs: [
      {
        q: 'Is a voluntary police interview less serious than an arrest?',
        a: 'No. A voluntary interview is conducted under caution, and anything said may be used as evidence in the same way as in an interview after arrest.',
      },
      {
        q: 'What is a Sexual Harm Prevention Order?',
        a: 'It is a court order that may be imposed on conviction for a listed offence where the court is satisfied it is necessary to protect the public from sexual harm. It can restrict internet use or contact with specified people. Its terms can be contested, and any restrictions must be proportionate.',
      },
    ],
    showInstructBlock: true,
    related: ['criminal-defence', 'youth-crimes'],
  },
]

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((a) => a.slug === slug)
}

export function getAreaTitle(slug: string): string {
  return getPracticeArea(slug)?.title ?? slug
}

// Old -> new slug redirects (criminal-only scope). Consumed by next.config.mjs.
export const slugRedirects: Record<string, string> = {
  'motoring-law': '/practice-areas/driving-offences',
  appeals: '/practice-areas/criminal-defence',
  immigration: '/practice-areas',
  'family-law': '/practice-areas',
  family: '/practice-areas',
  'civil-litigation': '/practice-areas',
  civil: '/practice-areas',
  'proceeds-of-crime': '/practice-areas',
  extradition: '/practice-areas',
  licensing: '/practice-areas',
  'regulatory-law': '/practice-areas',
  regulatory: '/practice-areas',
}
