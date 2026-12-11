import type { PracticeArea } from './practice-areas'

export interface SubPracticeArea extends PracticeArea {
  parentSlug: string
}

/** Shared Related-aside links for driving sub-pages (existing titles only). */
const DRIVING_ASIDE_ARTICLES: { href: string; label: string }[] = [
  {
    href: '/insights/do-i-need-a-solicitor-for-magistrates-court',
    label: "Do I need a solicitor for Magistrates' Court?",
  },
  {
    href: '/insights/first-hearing-magistrates-court',
    label: "What happens at a first hearing in the Magistrates' Court",
  },
  {
    href: '/insights/why-instruct-a-litigation-authorised-barrister-instead-of-a-solicitor',
    label: 'Why Instruct a Litigation-Authorised Barrister Instead of a Solicitor',
  },
  {
    href: '/insights/criminal-defence-solicitor-vs-barrister-uk',
    label:
      'What is the difference between a criminal defence solicitor and barrister in the UK',
  },
  {
    href: '/private-criminal-defence',
    label: 'Private Criminal Defence',
  },
]

export const subPracticeAreas: SubPracticeArea[] = [
  // ── DRIVING OFFENCES ──────────────────────────────────────────────────────

  {
    parentSlug: 'driving-offences',
    slug: 'drink-driving',
    title: 'Drink Driving & Failure to Provide',
    heroHeading: 'Drink Driving Lawyers',
    heroLocationPill: 'London and UK',
    metaTitle: 'Drink Driving Lawyers in London',
    metaDescription:
      'Defence for drink driving and failing to provide a specimen in England and Wales. Procedure, reasonable excuse, disqualification, and Magistrates’ Court representation.',
    kicker: 'Driving Offences',
    cardSummary: 'Drink driving or failure to provide. Specimen procedure, reasonable excuse, disqualification.',
    heroLead:
      'A drink driving or failure to provide charge usually puts the licence at risk before any plea is entered. On a suitable private case, Astons Law Chambers can take the instruction directly.',
    definition:
      'Drink driving is driving or attempting to drive over the alcohol limit (35 μg/100 ml breath, 80 mg/100 ml blood, or 107 mg/100 ml urine in England and Wales). Failure to provide a breath, blood, or urine specimen without a reasonable excuse is a separate offence. Both are heard in the [Magistrates’ Court](/insights/first-hearing-magistrates-court). A conviction normally means a driving ban of at least 12 months.',
    situation:
      'The licence — and often the job that depends on it — is usually what is at stake. Call before you enter a plea. The reading, the station procedure, and any reasonable excuse can still be examined.',
    actions: [
      'Breath, blood, and urine procedure — was the station process followed correctly?',
      'Device calibration and reliability.',
      'Alcohol taken after driving had ended (hip flask).',
      'Failure to provide — reasonable excuse and medical inability.',
      '[Special reasons](/practice-areas/driving-offences/exceptional-hardship-special-reasons) — asking the court not to disqualify in exceptional cases.',
      'Sentencing mitigation and drink-drive rehabilitation course where offered.',
      'Magistrates’ Court trial and sentence.',
    ],
    process: [
      'Roadside breath test, then arrest and evidential specimens at the station where required.',
      'Charge or postal requisition. [First hearing in the Magistrates’ Court](/insights/first-hearing-magistrates-court).',
      'Before plea: reading, device records, and any reasonable excuse for failure to provide can still be examined.',
      'On conviction, a ban of at least 12 months is the normal outcome. A rehabilitation course, if offered, can shorten an eligible ban — it does not remove it.',
    ],
    processHeading: 'How a drink driving case usually proceeds',
    actionsHeading: 'What the defence looks at',
    faqs: [
      {
        q: 'My reading was over the limit — is there any point getting advice?',
        a: 'Yes. The reading and the procedure used to get it can both be examined. Over the limit does not always mean the case is finished.',
      },
      {
        q: 'Is failure to provide treated as seriously as drink driving?',
        a: 'Yes. The headline maximums match driving over the limit: up to six months’ imprisonment, an unlimited fine, and a ban of at least 12 months (at least three years if convicted twice in 10 years).',
      },
      {
        q: 'What counts as a reasonable excuse?',
        a: 'A genuine reason that made providing impossible or unreasonable — often medical. Preference or wanting a solicitor first is not usually enough.',
      },
      {
        q: 'Can I avoid a disqualification?',
        a: 'A ban is the normal outcome. [Special reasons](/practice-areas/driving-offences/exceptional-hardship-special-reasons) can ask the court not to disqualify in exceptional cases. A rehabilitation course, if offered, can shorten a ban of 12 months or more — it does not remove it.',
      },
    ],
    context: {
      eyebrow: 'Act before plea',
      title: 'The licence is usually what this case is about.',
      body: 'Excess alcohol: check the reading and the station procedure. Failure to provide: check whether there was a reasonable excuse. Call before you plead.',
    },
    policeStation: {
      title: 'At the station for drink driving or failure to provide — call before the specimen process finishes.',
    },
    showInstructBlock: true,
    asideArticles: [
      ...DRIVING_ASIDE_ARTICLES,
      {
        href: '/insights/pre-charge-representations',
        label: 'What are pre-charge representations?',
      },
      {
        href: '/insights/how-to-get-police-to-drop-charges',
        label: 'How to get the police to drop charges',
      },
    ],
    related: ['driving-offences', 'totting-up', 'exceptional-hardship-special-reasons'],
  },

  {
    parentSlug: 'driving-offences',
    slug: 'drug-driving',
    title: 'Drug Driving (Section 5A)',
    heroHeading: 'Drug Driving Lawyers',
    heroLocationPill: 'London and UK',
    metaTitle: 'Drug Driving Lawyers in London',
    metaDescription:
      'Defence for section 5A drug driving in England and Wales. Specified drug limits, prescribed medication defence, blood specimen procedure, and Magistrates’ Court representation.',
    kicker: 'Driving Offences',
    cardSummary: 'Section 5A drug driving. Specified limits, prescribed medication defence, blood specimen procedure.',
    heroLead:
      'Section 5A does not require proof that driving was impaired, only that a specified drug was above the limit in blood. On a suitable private case, Astons Law Chambers can take the instruction directly.',
    definition:
      'Section 5A of the Road Traffic Act 1988 makes it an offence to drive, attempt to drive, or be in charge of a vehicle with a specified controlled drug in blood above the limit set for that drug. The prosecution does not have to prove that driving was impaired. A separate offence covers driving while unfit through drugs. Both are heard in the [Magistrates’ Court](/insights/first-hearing-magistrates-court). A conviction for driving over the limit normally means a ban of at least 12 months.',
    situation:
      'The licence — and often the job that depends on it — is usually what is at stake. Call before you enter a plea. The blood result, the station procedure, and any prescribed medication defence can still be examined.',
    actions: [
      'Whether the drug is a specified controlled drug and the reading exceeds the limit for that drug.',
      'Blood specimen procedure — how the sample was taken, stored, transported, and analysed.',
      'Roadside drug wipe versus the evidential blood result.',
      'Prescribed medication medical defence — prescribed or supplied for medical or dental purposes, taken as directed, and not contrary to advice about driving.',
      'Margin of uncertainty in laboratory readings.',
      '[Special reasons](/practice-areas/driving-offences/exceptional-hardship-special-reasons) — asking the court not to disqualify in exceptional cases connected with the offence.',
      'Sentencing mitigation at the Magistrates’ Court.',
    ],
    process: [
      'Roadside drug wipe — commonly screens for cannabis and cocaine.',
      'Positive screen usually leads to arrest and a blood sample at the station, taken by a healthcare professional.',
      'The sample goes to a laboratory. Results can take weeks or months, so many people are released while waiting before any charge. See [Released Under Investigation: What Happens Next?](/insights/released-under-investigation-what-happens-next).',
      'If charged, the case is heard in the [Magistrates’ Court](/insights/first-hearing-magistrates-court). Conviction for driving over the limit normally means a ban of at least 12 months.',
    ],
    processHeading: 'How a drug driving case usually proceeds',
    actionsHeading: 'What the defence looks at',
    faqs: [
      {
        q: 'I was taking prescribed medication — is that still drug driving?',
        a: 'It can be. Section 5A can catch drivers on prescription medicine above the limit for that drug. There is a medical defence where the drug was prescribed or supplied for medical or dental purposes, taken in line with the directions and instructions, and possession was lawful. The defence is not available if driving was contrary to advice about how long to wait after taking the drug.',
      },
      {
        q: 'Do the police have to prove I was impaired?',
        a: 'Not for section 5A. The prosecution has to show a specified drug in blood above the set limit. Impairment is for a separate offence of driving while unfit through drugs.',
      },
      {
        q: 'Can a blood test result be challenged?',
        a: 'Yes. How the sample was taken, stored, transported, and analysed all affect how much weight the result carries. Delay or poor handling can undermine it.',
      },
      {
        q: 'Can a drug driving ban be shortened by a rehabilitation course?',
        a: 'No. The drink-drive rehabilitation course that can shorten some [drink driving](/practice-areas/driving-offences/drink-driving) bans does not apply to section 5A drug driving. A ban is the normal outcome. [Special reasons](/practice-areas/driving-offences/exceptional-hardship-special-reasons) can ask the court not to disqualify, or to impose a shorter ban, only in exceptional cases connected with the offence.',
      },
    ],
    context: {
      eyebrow: 'Act before plea',
      title: 'The reading is not the whole case.',
      body: 'Illegal drugs: limits are set very low. Prescribed medication: a medical defence may apply if the drug was taken as directed and driving was not against advice. Call before you plead.',
    },
    policeStation: {
      title: 'At the station for drug driving — call before the blood specimen is taken where possible.',
    },
    showInstructBlock: true,
    asideArticles: [
      ...DRIVING_ASIDE_ARTICLES,
      {
        href: '/insights/pre-charge-representations',
        label: 'What are pre-charge representations?',
      },
      {
        href: '/insights/released-under-investigation-what-happens-next',
        label: 'Released Under Investigation: What Happens Next?',
      },
    ],
    related: ['driving-offences', 'totting-up', 'exceptional-hardship-special-reasons'],
  },

  {
    parentSlug: 'driving-offences',
    slug: 'totting-up',
    title: 'Speeding & Totting-Up Bans',
    heroHeading: 'Speeding & Totting-Up Lawyers',
    heroLocationPill: 'London and UK',
    metaTitle: 'Speeding & Totting-Up Lawyers in London',
    metaDescription:
      'Defence for speeding and totting-up bans in England and Wales. Penalty points, exceptional hardship, new-driver revocation, and Magistrates’ Court representation.',
    kicker: 'Driving Offences',
    cardSummary: 'Speeding points or a totting-up ban. Exceptional hardship. New-driver revocation.',
    heroLead:
      'Twelve points within three years usually means a mandatory ban, even when the latest matter is a single speeding ticket. On a suitable private case, Astons Law Chambers can take the instruction directly.',
    definition:
      'Speeding is driving above the limit for the road or vehicle. Many cases start with a fixed penalty of £100 and 3 points, or a speed awareness course where offered. Higher speeds go to the [Magistrates’ Court](/insights/first-hearing-magistrates-court), where the Sentencing Council bands point to a fine and either points or a short discretionary ban. Totting up is separate: once 12 or more penalty points fall to be taken into account within three years, the court must impose a minimum ban unless it finds [exceptional hardship](/practice-areas/driving-offences/exceptional-hardship-special-reasons). For new drivers, 6 or more points within two years of passing leads to licence revocation by the Secretary of State.',
    situation:
      'The licence is usually what is at stake, whether the live issue is the speeding itself or the points total it would create. Call before you accept a fixed penalty or enter a plea. The reading, the notice process, and any exceptional hardship argument can still be examined.',
    actions: [
      'Whether the speed alleged is proved — device type, calibration, and notice timing.',
      'Fixed penalty versus court: points risk if the licence is already close to twelve.',
      'Speed awareness course eligibility where the police offer it.',
      'Sentencing band at court — points, a short discretionary ban, or both considerations under the guideline.',
      'Whether the current offence tips the licence into totting up.',
      '[Exceptional hardship](/practice-areas/driving-offences/exceptional-hardship-special-reasons) — sworn evidence of consequences beyond ordinary inconvenience, often the effect on others.',
      'Repeat use of the same hardship grounds within three years is barred once they have already reduced or avoided a totting-up ban.',
      'New-driver probation: six points in two years means revocation, not a court exceptional-hardship hearing.',
    ],
    process: [
      'Camera or roadside detection. Within 14 days a Notice of Intended Prosecution is usually sent to the registered keeper for camera cases.',
      'Many drivers are offered a fixed penalty (£100 and 3 points) or, where eligible, a speed awareness course instead of points.',
      'If the matter goes to court, or if points would take the licence to twelve or more within three years, the hearing is in the [Magistrates’ Court](/insights/first-hearing-magistrates-court).',
      'At totting-up, the minimum ban is normally six months (longer if earlier qualifying bans count). The court can shorten or avoid it only if [exceptional hardship](/practice-areas/driving-offences/exceptional-hardship-special-reasons) is proved.',
    ],
    processHeading: 'How speeding and totting-up usually proceed',
    actionsHeading: 'What the defence looks at',
    faqs: [
      {
        q: 'Will I automatically get a ban for speeding?',
        a: 'No. Many first or lower-end cases are dealt with by fixed penalty or a speed awareness course. At court, the guideline uses speed bands: lower excess often means 3 points; higher excess can mean more points or a short discretionary ban. A longer ban can follow if the speed is treated as grossly excessive.',
      },
      {
        q: 'What is a totting-up ban?',
        a: 'When 12 or more penalty points are to be taken into account for offences within three years, the court must disqualify for at least six months unless it finds [exceptional hardship](/practice-areas/driving-offences/exceptional-hardship-special-reasons). One earlier qualifying ban in that window can raise the minimum to one year; two or more can raise it to two years.',
      },
      {
        q: 'What counts as exceptional hardship?',
        a: 'Almost every ban causes hardship. Losing your own job is not enough on its own. The court wants sworn evidence of exceptional consequences — often for people who depend on you — and whether other transport can avoid the harm. See [Exceptional Hardship & Special Reasons](/practice-areas/driving-offences/exceptional-hardship-special-reasons).',
      },
      {
        q: 'I passed my test less than two years ago — do the same rules apply?',
        a: 'No. If you reach 6 or more points for offences in the two-year probationary period, the licence is revoked by the Secretary of State. That is not a totting-up hearing, and exceptional hardship does not stop the revocation. A provisional licence and a fresh theory and practical test are required to drive again.',
      },
    ],
    context: {
      eyebrow: 'Before you accept the points',
      title: 'The ticket and the total are different problems.',
      body: 'Accepting a fixed penalty adds points even when the speed itself looks minor. If those points tip you to twelve within three years, the next hearing is about a ban. Check the running total before you pay.',
    },
    policeStation: undefined,
    showInstructBlock: true,
    asideArticles: DRIVING_ASIDE_ARTICLES,
    related: ['driving-offences', 'drink-driving', 'exceptional-hardship-special-reasons'],
  },

  {
    parentSlug: 'driving-offences',
    slug: 'exceptional-hardship-special-reasons',
    title: 'Exceptional Hardship & Special Reasons',
    heroHeading: 'Exceptional Hardship Lawyers for Driving Bans',
    heroLocationPill: 'London and UK',
    metaTitle: 'Exceptional Hardship Lawyers for Driving Bans',
    metaDescription:
      'Exceptional hardship for totting-up bans and special reasons to avoid obligatory disqualification or points. How the two arguments differ, and how Magistrates’ Court hearings usually run.',
    kicker: 'Driving Offences',
    cardSummary: 'Exceptional hardship or special reasons. Two different arguments. Magistrates’ Court.',
    // Hero IA + no-lazy 2026-12-08: one woven sentence (anchor + Astons). Not law-then-DA paste.
    // Law stamps: SC disqualification (EH restored 6 Aug 2026); RTOA s.34/s.35; CPS Jan 2026.
    heroLead:
      'Special reasons and exceptional hardship are different sentencing arguments — how the offence happened versus what a totting-up ban would mean for others — that Astons Law Chambers can take under Direct Access on a suitable private case.',
    definition:
      'Both are sentencing arguments after a guilty plea or conviction, not defences to the charge. They are heard in the [Magistrates’ Court](/insights/first-hearing-magistrates-court) when an obligatory ban, obligatory points, or a [totting-up](/practice-areas/driving-offences/totting-up) ban is in play.',
    situation:
      'Special reasons need offence-linked facts. Exceptional hardship needs sworn evidence of consequences beyond ordinary hardship — often the effect on others.',
    detailSections: [
      {
        heading: 'Special reasons',
        paragraphs: [
          'Where conviction would normally bring an obligatory ban or obligatory penalty points, the court may shorten or avoid that penalty only if there are special reasons. Those reasons must be mitigating circumstances directly connected with the offence. Circumstances personal to the driver — job, family, or need for a licence — are not special reasons.',
          'The driver has to prove the facts on the balance of probabilities. If the court finds special reasons, it still decides whether to use its discretion: avoid or shorten a ban, or withhold points. For points, that is usually all or none — not a reduced number.',
        ],
        bullets: [
          'Connected to the offence — for example emergency or short distance where the evidence supports them.',
          'Not a defence to the charge — guilt is already accepted or proved.',
          'Not personal hardship — that belongs under exceptional hardship at totting-up, if it applies.',
          'If the court withholds or shortens an obligatory ban, it must explain why.',
        ],
      },
      {
        heading: 'Exceptional hardship',
        paragraphs: [
          'When twelve or more penalty points fall to be taken into account, the court must impose a [totting-up](/practice-areas/driving-offences/totting-up) ban of at least the statutory minimum unless it is satisfied there are grounds to mitigate — and hardship other than exceptional hardship must be ignored.',
          'Almost every ban causes hardship. Loss of the driver’s own job is common and not enough on its own. Other than very exceptionally, the driver must give sworn evidence. The court looks for exceptional consequences, often for people who depend on the driver, and whether other transport can avoid the harm.',
        ],
        bullets: [
          'Totting-up only — not a substitute for special reasons on a [drink driving](/practice-areas/driving-offences/drink-driving) or [drug driving](/practice-areas/driving-offences/drug-driving) ban.',
          'Minimum ban is normally six months (longer if earlier qualifying bans count).',
          'Sworn evidence in almost every case, plus documents that show the consequences.',
          'The same grounds cannot be reused within three years once they have already reduced or avoided a totting-up ban.',
          'Offending after knowing the licence was at risk can weigh against the argument.',
        ],
      },
    ],
    process: [
      'Guilty plea or conviction first. These arguments come at sentence, not as a not-guilty trial.',
      'The court identifies which regime applies: obligatory ban, obligatory points, or totting-up.',
      'Special reasons: prove the offence facts, then the court decides whether to withhold or shorten the mandatory penalty.',
      'Exceptional hardship: prove exceptional consequences with sworn evidence. Ordinary hardship is shut out.',
      'If the argument fails, the usual mandatory points or minimum ban follow.',
      'If immediate custody is imposed with a ban, the ban is extended so it does not run down in prison — usually by one third of the custodial term from October 2026 for most standard determinate sentences. Suspended sentences do not attract the extension.',
    ],
    processHeading: 'What usually happens at the hearing',
    actions: [
      'Which penalty is actually in play — ban, points, or [totting-up](/practice-areas/driving-offences/totting-up).',
      'For special reasons: distance driven, how it was driven, and whether any alternative was realistic.',
      'For exceptional hardship: who else is affected, and whether other transport can cover the gap.',
      'Documents ready for the hearing — employment, care responsibilities, medical needs of others where relevant.',
      'Whether the same hardship grounds were used in the last three years.',
      'Whether custody is also likely — that can stretch how long the ban lasts.',
    ],
    actionsHeading: 'What to have clear before the hearing',
    faqs: [
      {
        q: 'Are special reasons and exceptional hardship the same thing?',
        a: 'No. Special reasons go to the facts of the offence and can affect an obligatory ban or points. Exceptional hardship goes to the consequences of a [totting-up](/practice-areas/driving-offences/totting-up) ban only.',
      },
      {
        q: 'Can I argue special reasons because I need my licence for work?',
        a: 'No. Need for a licence is not a special reason. It may matter for exceptional hardship at totting-up, but it fails the special reasons test.',
      },
      {
        q: 'If the court finds special reasons, do I keep my licence automatically?',
        a: 'No. Finding special reasons only opens a discretion. For a ban the court may avoid or shorten it. For points it is usually all or none.',
      },
      {
        q: 'What evidence does exceptional hardship usually need?',
        a: 'Sworn evidence plus documents. Own job loss alone is not enough. The court looks at the effect on others and whether other transport can avoid the harm.',
      },
      {
        q: 'If I get custody as well as a ban, how long am I off the road?',
        a: 'The ban is extended so it does not run down in prison. From October 2026 that is usually one third of the custodial term for most standard determinate sentences. Suspended sentences do not attract the extension.',
      },
    ],
    policeStation: undefined,
    showInstructBlock: true,
    asideArticles: [
      ...DRIVING_ASIDE_ARTICLES,
      {
        href: '/insights/instructing-a-barrister-directly-for-crown-court-trial',
        label: 'Instructing a barrister directly for Crown Court trial',
      },
    ],
    related: ['driving-offences', 'drink-driving', 'totting-up'],
  },

  // ── VIOLENT CRIMES ───────────────────────────────────────────────────────

  {
    parentSlug: 'violent-crimes',
    slug: 'abh',
    title: 'Actual Bodily Harm',
    heroHeading: 'ABH Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      "Criminal defence for Actual Bodily Harm (ABH) allegations, from police station interview to the Magistrates' Court and Crown Court.",
    metaTitle: 'ABH Defence Lawyers in London',
    metaDescription:
      'Criminal defence for ABH charges in London. Magistrates’ Court and Crown Court representation, police station support. Call 07922 247 999.',
    kicker: 'Violent Crimes',
    cardSummary: 'Actual bodily harm charge. Injury threshold, self-defence, Magistrates’ or Crown Court.',
    definition:
      'Actual bodily harm is an assault that causes injury more than fleeting or trivial — bruising, cuts, or lasting pain that goes beyond a simple battery, but falls short of the really serious harm required for GBH. The charge is either-way: less serious cases stay in the Magistrates’ Court; more serious ones can go to the Crown Court.',
    situation:
      'An ABH charge turns on whether the injury meets the threshold and whether the force used was unlawful. Self-defence, accident, and the reliability of the medical and witness evidence are often the live issues. Those points are best tested before any plea is entered.',
    actions: [
      'Police station representation at arrest.',
      'Bail applications and contested remand hearings.',
      'Injury-threshold arguments — whether the harm meets the ABH standard.',
      'Self-defence and accident arguments.',
      'Identification and CCTV evidence challenges.',
      'Magistrates’ Court or Crown Court trial and sentencing mitigation.',
    ],
    process: [
      'A short call to identify the allegation, the injury, the circumstances of the arrest, and any next court date.',
      'A written client-care letter setting out scope and fee.',
      'Disclosure review — the medical evidence, the witness accounts, and any CCTV. A view on plea, venue, and trial strategy.',
      'Representation at every hearing through to verdict.',
    ],
    processHeading: 'How an ABH case proceeds',
    processProse: [
      'An ABH allegation usually begins with an arrest and an interview under caution. Your first account — including any claim of self-defence — is recorded there and often shapes what follows.',
      'If charged, the first hearing decides bail and whether the case stays in the Magistrates’ Court or is sent to the Crown Court. The prosecution typically relies on medical notes or photographs of the injury, witness statements, and any CCTV.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The defence tests whether the injury truly crosses the line into actual bodily harm, and whether the force used was unlawful. Where self-defence arises, the question is whether the force was honestly thought necessary and was reasonable in the circumstances as you saw them.',
      'Identification, CCTV context, and inconsistencies in the complainant’s account are examined too. Where the evidence supports a lesser offence, or no offence at all, that is put early — before plea locks the case onto a track that is harder to reverse.',
    ],
    faqs: [
      {
        q: 'What is the difference between ABH and GBH?',
        a: 'Both involve injury, but GBH requires really serious harm. ABH covers injury that is more than trivial but does not reach that higher threshold. Which charge fits the facts affects the court and the sentencing range.',
      },
      {
        q: 'I was defending myself — can I still be charged with ABH?',
        a: 'Yes. You can be charged even where you say you acted in self-defence; the question is then whether the prosecution can disprove it. Self-defence succeeds where the force was honestly thought necessary and was reasonable in the circumstances as you saw them.',
      },
      {
        q: 'Will an ABH case go to the Crown Court?',
        a: 'Not always. ABH is either-way. Less serious cases can be tried in the Magistrates’ Court; more serious ones may be sent to the Crown Court. Allocation turns on the injury, the circumstances, and how the court assesses seriousness.',
      },
      {
        q: 'Will I go to prison for ABH?',
        a: 'ABH can attract a custodial sentence, but it depends on the level of harm, the circumstances, and mitigation. Some cases result in community orders or other non-custodial outcomes. What applies to your facts is covered on the first call.',
      },
      {
        q: 'Can I get bail?',
        a: 'Bail is decided at the first hearing. The court weighs the seriousness, any risk to witnesses, and your circumstances. There is still an argument to be made, and how it is put matters.',
      },
    ],
    context: {
      eyebrow: 'Injury threshold',
      title: 'Whether the harm meets the ABH standard shapes the whole case.',
      body: 'The charge, the court venue, and the defence approach all turn on the injury and how it was caused. Early instruction allows that to be framed before plea.',
    },
    policeStation: {
      title: 'In custody for ABH — call before the interview begins.',
    },
    related: ['violent-crimes', 'gbh', 'knife-crime', 'robbery'],
  },

  {
    parentSlug: 'violent-crimes',
    slug: 'gbh',
    title: 'Grievous Bodily Harm',
    heroHeading: 'GBH Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for Section 18 and Section 20 Grievous Bodily Harm (GBH) charges in the Crown Court, from police interview through to trial.',
    metaTitle: 'GBH Defence Lawyers in London',
    metaDescription:
      'Expert Crown Court defence for Grievous Bodily Harm (GBH) charges. We build robust self-defence and procedural challenges. Call for immediate advice.',
    kicker: 'Violent Crimes',
    cardSummary: 'Grievous bodily harm charge. Crown Court. Intent, self-defence, serious injury.',
    definition:
      'Grievous bodily harm is the causing of really serious bodily harm to another person. There are two forms: causing GBH with intent, which is tried in the Crown Court; and recklessly inflicting GBH, which is either-way. The form charged determines the sentencing range and the court venue.',
    situation:
      'A GBH charge carries a serious sentence and, for the more serious form, puts the case in the Crown Court. Whether the prosecution can prove the intent required for the more serious form is often the most important question in the case. The time to ask it is before plea.',
    actions: [
      'Police station representation at arrest.',
      'Bail applications and contested remand hearings.',
      'Intent arguments — the prosecution must prove state of mind for the more serious form.',
      'Self-defence and loss of control arguments.',
      'Identification and CCTV evidence challenges.',
      'Crown Court trial and sentencing mitigation.',
    ],
    process: [
      'A short call to identify the allegation, the injury, the circumstances of the arrest, and any next court date.',
      'A written client-care letter setting out scope and fee.',
      'Disclosure review — the medical evidence, the witness accounts, and any CCTV. A view on plea, venue, and trial strategy.',
      'Representation at every hearing through to verdict.',
    ],
    processHeading: 'How a GBH case proceeds',
    processProse: [
      'Because of the seriousness of the injuries, an arrest for GBH is often followed by a remand application, and police bail is frequently refused. The interview is where your account, including any claim of self-defence, is first recorded.',
      'The case is sent to the Crown Court. The prosecution relies heavily on medical evidence about the injuries, expert reports, and any CCTV. The more serious form of the offence, which requires proof of intent, carries the highest sentences.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The defence separates the act from the state of mind behind it. The most serious form requires proof that you intended really serious harm; without that, the case may fall to the lesser form, which only requires recklessness. That distinction can change the whole shape of a sentence.',
      'Self-defence is tested where it arises, looking at whether the force was necessary and proportionate to the threat as you saw it. The medical evidence is examined too, to see whether the injuries truly meet the threshold the charge requires.',
    ],
    faqs: [
      {
        q: 'I was defending myself — can I still be charged with GBH?',
        a: 'Yes. You can be charged even where you say you acted in self-defence; the question is then whether the prosecution can disprove it. Self-defence succeeds where the force was honestly thought necessary and was reasonable in the circumstances as you saw them.',
      },
      {
        q: 'What is the difference between the two forms of GBH?',
        a: 'Both involve really serious harm, but they differ on intent. The more serious form requires proof that you meant to cause that harm; the lesser form only requires that you were reckless as to causing some harm. The form charged sets the court and the sentencing range.',
      },
      {
        q: 'Will I go to prison for GBH?',
        a: 'GBH is a serious offence and a custodial sentence is a real prospect, especially for the intent form. Sentence turns on the level of harm, the circumstances, and mitigation, and reducing a charge from the intent form to the lesser form can make a significant difference.',
      },
      {
        q: 'Can I get bail?',
        a: 'Bail is decided at the first hearing and is often contested in GBH cases, where the court weighs the seriousness and any risk to witnesses. There is still an argument to be made, and how it is put matters.',
      },
    ],
    context: {
      eyebrow: 'Intent vs recklessness',
      title: 'What the prosecution has to prove determines the defence.',
      body: 'The form charged shapes the sentencing range, the court venue, and the approach to trial. Early instruction allows the case to be framed correctly from the start.',
    },
    policeStation: {
      title: 'In custody for GBH — call before the interview begins.',
    },
    related: ['violent-crimes', 'abh', 'knife-crime', 'robbery'],
  },

  {
    parentSlug: 'violent-crimes',
    slug: 'knife-crime',
    title: 'Knife Crime',
    heroHeading: 'Knife Crime Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      "Criminal defence for knife crime and bladed article allegations, from police station interview to the Magistrates' Court and Crown Court.",
    metaTitle: 'Knife Crime Lawyers in London',
    metaDescription:
      'Specialist defence for possession of a bladed article and knife crime allegations. We explore lawful excuse and procedural flaws to protect your liberty.',
    kicker: 'Violent Crimes',
    cardSummary: 'Bladed article possession, threatening with a knife. Custody is a realistic outcome.',
    definition:
      'Knife crime offences include carrying a bladed article or offensive weapon in a public place, threatening with a blade, and using a knife in the commission of another offence. They range from summary matters to serious Crown Court indictments, and custody is more common than people expect.',
    situation:
      'Custody is a realistic outcome for knife offences, particularly for threatening or for a second possession charge. The defences — lawful excuse, good reason, no knowledge of possession — turn on the specific facts. Early instruction allows the evidence that supports them to be gathered before it is lost.',
    actions: [
      'Possession of a bladed article in a public place — lawful excuse and good reason defences.',
      'Threatening with a bladed article — intent and context arguments.',
      "Knife used in assault or robbery: role and contribution arguments in multi-defendant cases.",
      'Second and subsequent possession offences: minimum custodial sentence implications.',
      'Crown Court trial and sentencing mitigation.',
    ],
    process: [
      'A short call to identify what was found, where, in what circumstances, and the hearing date.',
      'A written client-care letter setting out scope and fee.',
      "Disclosure review — the search record, the stop circumstances, and any CCTV or witnesses.",
      "Representation at the Magistrates' or Crown Court.",
    ],
    processHeading: 'How a knife crime case proceeds',
    processProse: [
      'Most knife allegations begin with a stop and search. What you tell the police about why you had the item, and where you had it, is recorded at interview and becomes central to the case.',
      'Simple possession can be dealt with at the Magistrates’ Court, while threatening with a blade or using one in another offence is sent to the Crown Court. The courts take a firm line, and custody is a realistic outcome even for possession, more so for a second offence.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The first question is often whether the stop and search was lawful. Where it was not, there may be grounds to challenge how the item came to be found at all.',
      'If possession is admitted, the law allows for a good reason or lawful authority — a blade needed for work, for example, or as part of a religious observance. Carrying something for self-protection is not a good reason. Whether a recognised reason applies turns on the precise facts at the moment of the stop.',
    ],
    faqs: [
      {
        q: 'I had the knife for work — is that a defence?',
        a: 'It can be. Needing a blade for work is a recognised good reason, but it has to fit the facts: what the item was, why you had it at that moment, and where you were stopped. The same does not apply to carrying something for protection.',
      },
      {
        q: 'I did not know the knife was there — can I still be convicted?',
        a: 'Knowledge matters. If you genuinely did not know the item was on you or in your vehicle, that goes to the heart of the case, though it has to be supported by the circumstances.',
      },
      {
        q: 'Will I go to prison for carrying a knife?',
        a: 'Custody is a real possibility. The courts treat knife possession as a deterrent matter, and a second possession offence in particular carries a minimum custodial sentence in most cases. The circumstances and mitigation still matter.',
      },
      {
        q: 'I am under 18 — does it work differently?',
        a: 'Yes. A young person’s case is heard in the Youth Court under its own procedure, with reporting restrictions and a parent or guardian involved, and the approach to sentence is different from the adult courts.',
      },
    ],
    context: {
      eyebrow: 'Custody risk',
      title: 'Defences turn on what was found, where, and why.',
      body: 'Lawful excuse and good reason must be argued with evidence.',
    },
    policeStation: {
      title: 'Arrested for a knife offence — call before the interview begins.',
    },
    related: ['violent-crimes', 'gbh', 'robbery'],
  },

  {
    parentSlug: 'violent-crimes',
    slug: 'domestic-abuse',
    title: 'Domestic Abuse & Coercive Control',
    heroHeading: 'Domestic Abuse Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for domestic abuse, assault, and coercive control allegations, including police interviews, bail conditions, and court representation.',
    metaTitle: 'Domestic Abuse Defence Lawyers in London',
    metaDescription:
      'Highly confidential criminal defence for domestic abuse, assault, and coercive control allegations. Protect your reputation and liberty with expert counsel.',
    kicker: 'Violent Crimes',
    cardSummary:
      'Domestic abuse, coercive control allegations. Special procedures. Police station to Crown Court.',
    definition:
      "Domestic abuse covers criminal allegations between intimate partners or family members: assault, harassment, stalking, and coercive or controlling behaviour. Each offence carries its own evidential framework, including risk assessments, special measures for complainants, and restraining orders that can be imposed before any conviction.",
    situation:
      'The police often proceed even when the complainant does not wish to press charges. An arrest triggers bail conditions, a risk assessment, and sometimes a non-molestation order — all of which affect daily life before any hearing. The strongest moment to act is at the police station, before the interview.',
    actions: [
      'Police station representation and interview advice.',
      'Bail and conditional caution challenges.',
      'Non-molestation and restraining order conditions — challenging terms imposed.',
      'Coercive control: threshold and course-of-conduct arguments.',
      'Reluctant complainant evidence and hearsay challenges.',
      "Crown Court and Magistrates' Court trial representation.",
    ],
    process: [
      'A short call to identify the allegation, the complainant, any bail conditions in place, and the next court date.',
      'A written client-care letter setting out scope and fee.',
      "Disclosure review — the risk assessment, the complainant's account, CCTV, and phone records.",
      'Representation at every stage, from bail hearing through to verdict.',
    ],
    processHeading: 'How a domestic abuse case proceeds',
    processProse: [
      'These cases often move forward even when the complainant does not want to pursue them, because the decision rests with the prosecution rather than the individual. An arrest usually brings immediate bail conditions, which can mean leaving your home and having no contact with the complainant while the case runs.',
      'Coercive control allegations are built differently from a single assault. The police gather phone data, messages, and financial records to show a pattern of behaviour over time, and the case is often heard in the Crown Court.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'Where coercive control is alleged, the defence tests whether the behaviour really crosses the legal line: whether it was a genuine pattern with a serious effect, or ordinary relationship conflict recast after the fact. Context is everything, and isolated messages can read very differently when seen in full.',
      'Where the complainant withdraws, the prosecution may still try to proceed on the surrounding evidence, and the strength of that evidence can be challenged. Bail conditions imposed in the meantime can also be contested.',
    ],
    faqs: [
      {
        q: 'The complainant does not want to give evidence — will the case still go ahead?',
        a: 'It can. The decision to prosecute belongs to the Crown, not the complainant, and cases sometimes continue on other evidence such as messages or a recorded 999 call. How strong that evidence is can be tested.',
      },
      {
        q: 'I have been given bail conditions — can I challenge them?',
        a: 'Yes. Conditions such as being kept out of your home or away from your children can be challenged, and the court can vary them. Whether a challenge is likely to succeed depends on the circumstances.',
      },
      {
        q: 'What is coercive or controlling behaviour?',
        a: 'It is a pattern of behaviour against someone you are personally connected to that controls or frightens them — for example isolating them, controlling money, or monitoring their movements. It does not require physical violence, but it does require a repeated course of conduct with a serious effect.',
      },
      {
        q: 'Will I have a record if the case is dropped?',
        a: 'If the matter is dropped with no charge or caution, there is no conviction. An arrest can still be recorded, and a caution counts differently from a charge, so what shows up later depends on how the case ends.',
      },
    ],
    context: {
      eyebrow: 'Bail and conditions',
      title: 'The arrest triggers consequences before any conviction.',
      body: 'Bail conditions, non-molestation orders, and contact restrictions affect daily life immediately. Acting early keeps the options open.',
    },
    policeStation: {
      title: 'Arrested for domestic abuse — call before the interview. The first account matters.',
    },
    related: ['violent-crimes', 'gbh', 'youth-crimes'],
  },

  {
    parentSlug: 'violent-crimes',
    slug: 'robbery',
    title: 'Robbery',
    heroHeading: 'Robbery Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for robbery and armed robbery charges in the Crown Court, from police station interview through to trial.',
    metaTitle: 'Robbery Defence Lawyers in London',
    metaDescription:
      'Serious defence for robbery and armed robbery charges. We challenge identification evidence and joint enterprise allegations in the Crown Court.',
    kicker: 'Violent Crimes',
    cardSummary: 'Robbery charge. Crown Court. Identification, joint enterprise, force threshold.',
    definition:
      'Robbery is theft using force or the threat of force against a person. It is an indictable offence tried in the Crown Court. Whether force or a threat of force was used — and the nature of it — is frequently a central issue in contested cases.',
    situation:
      "A robbery charge puts the defendant in the Crown Court facing a custodial sentence as the likely outcome on conviction. The defences — identification, joint enterprise, the degree of force used — need to be assessed against the prosecution's evidence before any decision about plea is made.",
    actions: [
      'Police station representation at arrest.',
      'Identification evidence challenges — CCTV, cell-site, and eyewitness evidence.',
      "Joint enterprise: contesting the defendant's role and knowledge.",
      'Force threshold arguments: whether what happened constituted robbery rather than theft.',
      'Aggravated robbery where a weapon was used.',
      'Crown Court trial and sentencing mitigation.',
    ],
    process: [
      "A short call to identify the allegation, the prosecution's evidence, and any next court date.",
      'A written client-care letter setting out scope and fee.',
      'Disclosure review — the CCTV, the identification material, and the prosecution schedule.',
      'Representation at the Crown Court through to verdict and sentence.',
    ],
    processHeading: 'How a robbery case proceeds',
    processProse: [
      'Robbery is treated as one of the most serious offences, so an arrest is usually followed by a remand application and bail is hard to secure. The investigation leans on CCTV, phone location data, and identification procedures to place a suspect at the scene.',
      'The case bypasses any trial at the Magistrates’ Court and is sent straight to the Crown Court. On conviction a custodial sentence is the usual starting point, even for someone with no previous convictions.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'Identification is frequently the first battleground. Where a suspect was masked or the incident was brief, eyewitness accounts and CCTV can be tested for reliability, and the accuracy of phone location evidence can be challenged.',
      'Where more than one person is involved, the question is what each actually did and intended. Being present is not the same as taking part, and the defence examines whether a person shared the intention to use force and steal. Whether what happened was truly robbery, rather than a separate theft and assault, can also be in issue.',
    ],
    faqs: [
      {
        q: 'Will I be remanded in custody?',
        a: 'Possibly. Bail is contested in robbery cases, and the court weighs the seriousness and any risk to witnesses, so remand is a real prospect. There is still a bail argument to make, and how it is presented matters.',
      },
      {
        q: 'The CCTV does not clearly show me — does that matter?',
        a: 'Yes. Identification is often the weakest part of a robbery case. Unclear footage, a brief sighting, or a masked suspect all give grounds to test how safe the identification really is.',
      },
      {
        q: 'I was there but I did not use force — will I still be convicted?',
        a: 'Not automatically. The prosecution would have to show you shared the plan to use force and steal, not merely that you were present. What you knew and what you did are exactly what the defence examines.',
      },
      {
        q: 'What makes it robbery rather than theft?',
        a: 'Robbery is theft combined with force, or the threat of force, used in order to steal. If force was not used to carry out the theft — for example a fight that happened to be followed by a taking — the right charges may be separate theft and assault, which are treated differently.',
      },
    ],
    context: {
      eyebrow: 'Crown Court',
      title: 'Identification and role are the two most important questions.',
      body: 'Who was there, what they knew, and what they did are each open to examination. Early disclosure review reveals what the prosecution has.',
    },
    policeStation: {
      title: 'Arrested for robbery — call before the interview. The first account matters.',
    },
    related: ['violent-crimes', 'gbh', 'knife-crime'],
  },

  // ── DRUG OFFENCES ────────────────────────────────────────────────────────

  {
    parentSlug: 'drug-offences',
    slug: 'possession-with-intent',
    title: 'Possession with Intent to Supply',
    heroHeading: 'Possession with Intent to Supply Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for possession with intent to supply (PWITS) charges, challenging forensic, phone, and disclosure evidence from interview to Crown Court.',
    metaTitle: 'Possession with Intent to Supply Lawyers in London',
    metaDescription:
      'Charged with Possession with Intent to Supply (PWITS)? We challenge police intent assumptions and phone evidence to fight for downgrading or acquittal.',
    kicker: 'Drug Offences',
    cardSummary: 'Possession with intent to supply. Intent is the central issue. Crown Court.',
    definition:
      'Possession with intent to supply is a more serious charge than simple possession. The prosecution must prove both that the defendant possessed a controlled drug and that they intended to supply it to another person. The evidence used to establish intent is frequently challenged.',
    situation:
      'The charge puts the defendant in a different sentencing bracket from simple possession. The prosecution builds the case for intent from the quantity, the packaging, digital messages, and cash. Each of those elements can be examined. The difference between possession and intent to supply is often where the defence is found.',
    actions: [
      'Intent challenges — quantity, packaging, messages, and cash evidence.',
      "Forensic challenges — purity analysis, weight, and attribution to the defendant.",
      "Personal use arguments: contesting intent by reference to the defendant's own use.",
      'Disclosure review for joint enterprise and supply chain role.',
      'Crown Court trial and sentencing mitigation.',
    ],
    process: [
      "A short call to identify what was found, where, and what the prosecution's case for intent is.",
      'A written client-care letter setting out scope and fee.',
      'Disclosure review — the forensic evidence, the digital messages, and any co-defendant material.',
      'Representation at the Crown Court through to verdict and sentence.',
    ],
    processHeading: 'How a possession with intent case proceeds',
    processProse: [
      'These cases usually follow a stop, a vehicle search, or a search of a property that turns up drugs alongside items the police read as signs of dealing — packaging, scales, cash, or a second phone. What you say at interview about why those things were there matters from the start.',
      'Because intent to supply is alleged, the case is usually sent to the Crown Court, which puts it in a far higher sentencing bracket than simple possession. Phones and devices are examined for messages, and that analysis can take months.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The dividing line between possession and intent to supply is where most of these cases are won or lost. The prosecution builds intent from circumstantial evidence — the quantity, how it was packaged, cash, and messages — and each strand can be examined and explained.',
      'Where the drugs were genuinely for personal use, even in a larger quantity bought to save money, that account can be put forward. The forensic evidence on weight and purity, and whether the items can be attributed to you at all, are also open to challenge.',
    ],
    faqs: [
      {
        q: 'How does the prosecution prove intent to supply?',
        a: 'Rarely by catching someone in the act. Intent is usually inferred from the surrounding evidence — the quantity, individual packaging, scales, cash, and messages on a phone. Because it is built on inference, each part of it can be questioned.',
      },
      {
        q: 'What if I was holding them for someone else?',
        a: 'Holding drugs for another person can still be supply in law, but the circumstances matter a great deal, including whether you were pressured or exploited into doing it. How that is presented can change the charge or the sentence.',
      },
      {
        q: 'What if they were for my own use?',
        a: 'Personal use, even of a larger amount bought in bulk, is a recognised answer to an intent to supply allegation. Whether it succeeds depends on the quantity and the rest of the evidence, but it can reduce the charge to simple possession.',
      },
      {
        q: 'Will legal aid cover this?',
        a: 'Astons Law Chambers is not a legal aid contract holder. Where legal aid applies, it is arranged through a partner solicitor firm at no cost to you.',
      },
    ],
    context: {
      eyebrow: 'Intent is the issue',
      title: 'Personal use and supply are different charges with different sentences.',
      body: 'The prosecution must prove intent. That case is built from circumstantial evidence — and each element can be examined. Early disclosure review sets the defence strategy.',
    },
    policeStation: {
      title: 'In custody for possession or supply — call before the interview begins.',
    },
    related: ['drug-offences', 'drug-supply', 'county-lines'],
  },

  {
    parentSlug: 'drug-offences',
    slug: 'drug-supply',
    title: 'Drug Supply & Dealing Defence',
    heroHeading: 'Drug Supply & Conspiracy Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for drug supply, dealing, and conspiracy charges in the Crown Court, from police station interview through to trial.',
    metaTitle: 'Drug Supply & Conspiracy Lawyers in London',
    metaDescription:
      'Expert defence against drug supply and conspiracy allegations. We meticulously analyze cell-site data and police disclosure to build your case.',
    kicker: 'Drug Offences',
    cardSummary: 'Drug supply and dealing. Role in the supply chain determines the sentence.',
    definition:
      "Drug supply is the offence of supplying or offering to supply a controlled drug to another person. It includes actual supply and being concerned in supply. The sentence depends heavily on the defendant's role — whether they were an organiser, a runner, or somewhere in between.",
    situation:
      'A supply charge puts the case in the Crown Court and carries a custodial sentence in most circumstances. The most important question is role: organiser, supplier, courier, or street dealer. Role determines the sentencing range and is often where the defence is built.',
    actions: [
      "Role challenges — contesting the prosecution's characterisation of the defendant's position in the supply chain.",
      'Disclosure review for digital, cell-site, and surveillance evidence.',
      'Forensic challenges — attribution, quantity, purity.',
      'Duress and exploitation defences where relevant.',
      'Guilty plea timing and sentencing mitigation.',
      'Crown Court trial representation.',
    ],
    process: [
      "A short call to identify the allegation, what the police found, and the prosecution's case.",
      'A written client-care letter setting out scope and fee.',
      'Disclosure review — the electronic evidence, the surveillance, and the forensic analysis.',
      'Trial preparation and representation at the Crown Court.',
    ],
    processHeading: 'How a drug supply case proceeds',
    processProse: [
      'Supply cases often come out of long, covert investigations: surveillance, test purchases, or material recovered from encrypted phone networks. By the time of arrest the prosecution may hold a large volume of data, and the case can run to thousands of pages.',
      'Supply, especially of the most serious drugs, is sent to the Crown Court and carries a custodial sentence in most circumstances. Where there is a conviction, the prosecution can also move to take assets said to be the proceeds of the offending.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'Role is the single most important question in most supply cases. The sentence for someone who organised and profited is very different from that for a courier following orders, and the defence works to place a person accurately within the operation rather than at the top of it.',
      'Much turns on attribution: whether a particular phone, message, or handle was really yours. The lawfulness of covert surveillance, the reliability of any undercover identification, and the meaning read into communications are all open to challenge. Where a person was coerced or exploited, that can be raised as well.',
    ],
    faqs: [
      {
        q: 'How does role affect the sentence?',
        a: 'Heavily. Sentencing for supply is built around the part you played — from leading an operation down to acting as a runner under direction. Establishing the right role, rather than accepting the prosecution’s, is often the most valuable part of the defence.',
      },
      {
        q: 'I was just delivering — will that help?',
        a: 'It can. Acting as a courier under direction is treated very differently from organising the supply. The prosecution’s characterisation of your role is not the final word, and it can be contested with the evidence.',
      },
      {
        q: 'Can I be convicted on text messages alone?',
        a: 'Potentially. Messages offering or arranging drugs, linked to a phone said to be yours, can support a conviction even without drugs being found on you. That makes attribution — proving the phone was actually yours — a key area of challenge.',
      },
      {
        q: 'Is legal aid available for a supply case?',
        a: 'Astons Law Chambers is not a legal aid contract holder. Where legal aid applies, it is arranged through a partner solicitor firm at no cost to you.',
      },
    ],
    context: {
      eyebrow: 'Role in the supply chain',
      title: 'Role is the most important argument in most supply cases.',
      body: 'What the defendant did, what they knew, and what they gained from it all form part of the case.',
    },
    policeStation: {
      title: 'In custody for drug supply — call before the interview begins.',
    },
    related: ['drug-offences', 'possession-with-intent', 'county-lines'],
  },

  {
    parentSlug: 'drug-offences',
    slug: 'county-lines',
    title: 'County Lines Defence',
    heroHeading: 'County Lines Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Criminal defence for county lines drug supply allegations, including Modern Slavery Act defences and Crown Court representation.',
    metaTitle: 'County Lines Defence Lawyers in London',
    metaDescription:
      'Specialist defence for County Lines drug operations. We utilize Modern Slavery Act (Section 45) defences for exploited individuals. Contact us 24/7.',
    kicker: 'Drug Offences',
    cardSummary: 'County lines supply network. Exploitation and modern slavery defence. Crown Court.',
    definition:
      'County lines is a drug supply model that uses a dedicated phone line and a network of individuals — often young or vulnerable people — to distribute drugs from urban centres to smaller towns. Many defendants in these cases were coerced or exploited rather than acting freely.',
    situation:
      'Many county lines defendants are victims of exploitation. The modern slavery and trafficking defence — and the statutory defence under the Modern Slavery Act — can be determinative if the exploitation is established. The urgency is identifying that dimension of the case before the first court appearance.',
    actions: [
      'Modern Slavery Act statutory defence — where the defendant was compelled to commit the offence as a result of slavery or exploitation.',
      'Cuckooing and exploitation evidence: identifying and documenting coercion.',
      "Role challenges — where the defendant's role was as a runner under direction, not an organiser.",
      'Youth context: specific protections and procedures where the defendant is under 18.',
      'Referral to the National Referral Mechanism where appropriate.',
      'Crown Court trial and sentencing mitigation.',
    ],
    process: [
      "A short call to identify the defendant's role, whether there are signs of exploitation, and the stage of proceedings.",
      'A written client-care letter setting out scope and fee.',
      'Investigation into the exploitation dimension — records, communications, welfare background — before any plea is entered.',
      'Representation at the Crown Court, with the modern slavery argument fully developed.',
    ],
    processHeading: 'How a county lines case proceeds',
    processProse: [
      'These cases are built from phone and location data linking a controlling line to the movements of the people carrying drugs. Arrests often happen at an address that has been taken over from a vulnerable occupant, or during a journey between towns.',
      'The charges are usually supply or conspiracy and are heard in the Crown Court, where sentences for those running an operation are severe. For the young or vulnerable people used as couriers, the most important early step is identifying whether they were exploited rather than acting freely.',
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'Where a person was coerced or trafficked into carrying drugs, there is a statutory defence for those compelled to offend through exploitation. Establishing it can be decisive, and it can be supported by a formal referral that assesses whether someone is a victim of modern slavery.',
      'The threshold is more protective for children than for adults. Beyond that defence, role still matters: someone directed as a runner is in a very different position from an organiser, and the evidence of exploitation, coercion, and background all bear on how the case is resolved.',
    ],
    faqs: [
      {
        q: 'What is the modern slavery defence for county lines?',
        a: 'It is a defence for people who committed an offence because they were forced to through exploitation or trafficking. If it is established, it can prevent a conviction altogether. Whether it applies depends on the individual’s circumstances.',
      },
      {
        q: 'How do I know if the exploitation defence applies?',
        a: 'It depends on how the person came to be involved: whether they were coerced, threatened, or controlled, and how old they are, since the protection is stronger for under-18s. A formal assessment can help establish it, and that process can be started early.',
      },
      {
        q: 'What is cuckooing?',
        a: 'It is where a gang takes over the home of a vulnerable person and uses it as a base for dealing. Recognising that someone was a victim of cuckooing, rather than a willing participant, can change the whole direction of their case.',
      },
      {
        q: 'My child has been arrested — what should I do?',
        a: 'Call as early as possible, and raise any sign that they were pressured or exploited before the interview takes place. Children drawn into county lines are often victims first, and that has to be identified from the outset. A parent or guardian can be present.',
      },
    ],
    context: {
      eyebrow: 'Modern Slavery Act',
      title: 'Exploitation can be a complete defence.',
      body: 'Where someone was forced into carrying drugs, recognising the exploitation early can change the case.',
    },
    policeStation: {
      title: 'Arrested for county lines — signs of exploitation should be raised before the interview.',
    },
    related: ['drug-offences', 'drug-supply', 'possession-with-intent'],
  },
]

export function getSubPracticeArea(
  parentSlug: string,
  slug: string,
): SubPracticeArea | undefined {
  return subPracticeAreas.find((a) => a.parentSlug === parentSlug && a.slug === slug)
}

export function getSubAreaBySlug(slug: string): SubPracticeArea | undefined {
  return subPracticeAreas.find((a) => a.slug === slug)
}
