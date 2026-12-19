import type { PracticeArea } from './practice-areas'

export interface SubPracticeArea extends PracticeArea {
  parentSlug: string
}

export interface GrandchildPracticeArea extends SubPracticeArea {
  parentSubSlug: string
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
      'The licence — and often the job that depends on it — is usually what is at stake. Call before you enter a plea. The blood result, the station procedure, and any prescribed medication defence can still be examined. Illegal drugs: limits are set very low. Prescribed medication: a medical defence may apply if the drug was taken as directed and driving was not against advice.',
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
      'The licence is usually what is at stake, whether the live issue is the speeding itself or the points total it would create. Call before you accept a fixed penalty or enter a plea. The reading, the notice process, and any exceptional hardship argument can still be examined. Accepting a fixed penalty adds points even when the speed itself looks minor. If those points tip you to twelve within three years, the next hearing is about a ban. Check the running total before you pay.',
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
      'Actual bodily harm is an assault that causes injury more than fleeting or trivial, such as severe bruising, a broken bone or a cut that needs stitches. It goes beyond a simple battery but falls short of the really serious harm required for GBH. The charge is either-way: less serious cases stay in the Magistrates’ Court; more serious ones can go to the Crown Court.',
    situation:
      'An ABH charge turns on whether the injury meets the threshold and whether the force used was unlawful. Self-defence, accident, and the reliability of the medical and witness evidence are often the live issues. Those points are best tested before any plea is entered. The charge, the court venue, and the defence approach all turn on the injury and how it was caused.',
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
        a: 'ABH can attract a custodial sentence, but it depends on the level of harm, the circumstances, and mitigation. Some cases result in community orders or other non-custodial outcomes. For convictions on or after 22 March 2026, a prison sentence of 12 months or less must usually be suspended unless exceptional circumstances or a statutory exception apply. What applies to your facts is covered on the first call.',
      },
      {
        q: 'Can I get bail?',
        a: 'Bail is decided at the first hearing. The court weighs the seriousness, any risk to witnesses, and your circumstances. There is still an argument to be made, and how it is put matters.',
      },
      {
        q: 'Does a bruise or a broken nose count as ABH?',
        a: 'A broken nose usually does. A bruise depends on how bad it is. ABH means an injury that is more than minor or short-lived, though it does not have to be permanent. Prosecutors treat damaged teeth or bones, extensive or severe bruising, cuts that need stitches and being knocked unconscious as likely ABH. Grazes, scratches, minor bruising, swelling and small surface cuts usually point to common assault instead. A recognised psychiatric illness backed by medical evidence can also count, and the injury is judged against the age and health of the person hurt.',
      },
      {
        q: 'Will an ABH caution or conviction show on my DBS check?',
        a: "A basic check only shows convictions and conditional cautions that are not yet spent. A simple caution is spent straight away, a conditional caution after 3 months, and a conviction after a period that depends on the sentence. ABH is on the government's list of offences that are never filtered, so any ABH conviction, and any caution given to an adult, will always show on standard and enhanced checks, however long ago it was.",
      },
      {
        q: 'Can my ABH charge be reduced to common assault?',
        a: 'It can, but it is not automatic. The prosecution must prove the injury reaches the ABH level, and where the evidence does not support that, prosecutors can review the charge or accept a guilty plea to common assault. Their guidance says a plea to a lesser offence should not normally be accepted unless the original charge was wrong or the circumstances have materially changed. In domestic cases, the complainant withdrawing their support does not on its own make the offence less serious.',
      },
    ],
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
    cardSummary: 'Grievous bodily harm charge. Magistrates’ or Crown Court. Intent, self-defence, serious injury.',
    definition:
      'Grievous bodily harm is the causing of really serious bodily harm to another person. There are two forms: causing GBH with intent, which is tried in the Crown Court; and recklessly inflicting GBH, which is either-way. The form charged determines the sentencing range and the court venue.',
    situation:
      'A GBH charge carries a serious sentence and, for the more serious form, puts the case in the Crown Court. Whether the prosecution can prove the intent required for the more serious form is often the most important question in the case. The time to ask it is before plea. The form charged shapes the sentencing range, the court venue, and the approach to trial.',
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
      {
        q: 'Can I get a suspended sentence for a first-offence GBH without intent?',
        a: 'Yes, it is possible. For convictions on or after 22 March 2026, courts can suspend a prison sentence of up to 3 years, and there is a presumption that sentences of 12 months or less must be suspended unless exceptional circumstances or a statutory exception apply. For GBH without intent, sentences range from a community order up to 4 years and 6 months, so a first offence with strong mitigation or an early guilty plea can fall within the suspended range.',
      },
      {
        q: 'Does one punch or a broken bone automatically mean a GBH charge?',
        a: 'Not automatically. GBH requires really serious harm, and prosecutors assess the injury in context, including its effect on the victim and whether it needed significant medical treatment. A single punch that causes a serious fracture is often charged as GBH without intent rather than GBH with intent, because proving an intention to cause really serious harm from one blow is harder than proving recklessness as to some harm.',
      },
      {
        q: 'Will a GBH conviction ever come off my DBS check?',
        a: "It depends on the level of check. Once a conviction becomes spent, it no longer appears on a basic DBS check, though a prison sentence of more than 4 years for a serious violent offence is never spent. Both forms of GBH are on the government's specified list of offences that are never filtered from standard and enhanced DBS checks, so a conviction will always show on those checks.",
      },
    ],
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
      {
        q: 'Can I be arrested for carrying a lock knife or multi-tool if the blade is under 3 inches?',
        a: 'It can be. A lock knife is not a folding pocketknife, so the 3 inch exception does not cover it. Carrying one in a public place is an offence unless the person can prove good reason or lawful authority. A multi-tool with a prohibited blade can also be an offence, even if it has other tools such as a screwdriver.',
      },
      {
        q: 'I forgot my work knife was in my pocket or bag. Is that a defence?',
        a: 'Forgetting on its own is not a defence. The person may have a defence if they had a good reason to carry the knife, such as use at work, and then genuinely forgot it was still there. Courts look at why the knife was in that place, not just at the forgetting.',
      },
      {
        q: 'Can I still be arrested if my folding pocket knife is under 3 inches and non-locking?',
        a: "It can be. A folding pocketknife with a non-locking blade of 3 inches or less is outside the bladed article offence. It can still be an offensive weapon if it was made or adapted to cause injury, or if the person carrying it intended to use it that way. The person carrying it must prove lawful authority or reasonable excuse. A constable may arrest without a warrant where they have reasonable cause to believe an offence is being committed and are not satisfied about the person's identity or address, or where arrest is needed to prevent another offence in which the weapon might be used.",
      },
    ],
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
      'Robbery is theft using force or the threat of force against a person. It is an indictable offence tried in the Crown Court. Whether force or a threat of force was used, and the nature of it, is frequently a central issue in contested cases.',
    situation:
      "A robbery charge puts the defendant in the Crown Court facing a custodial sentence as the likely outcome on conviction. The defences, such as identification, joint enterprise and the degree of force used, need to be assessed against the prosecution's evidence before any decision about plea is made. Who was there, what they knew, and what they did are each open to examination. Early disclosure review reveals what the prosecution has.",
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
        q: 'The CCTV does not clearly show me. Does that matter?',
        a: 'Yes. Identification is often the weakest part of a robbery case. Unclear footage, a brief sighting, or a masked suspect all give grounds to test how safe the identification really is.',
      },
      {
        q: 'I was there but I did not use force. Will I still be convicted?',
        a: 'Not automatically. The prosecution would have to show you shared the plan to use force and steal, not merely that you were present. What you knew and what you did are exactly what the defence examines.',
      },
      {
        q: 'What makes it robbery rather than theft?',
        a: 'Robbery is theft combined with force, or the threat of force, used in order to steal. If force was not used to carry out the theft, for example a fight that happened to be followed by a taking, the right charges may be separate theft and assault, which are treated differently.',
      },
    ],
    policeStation: {
      title: 'Arrested for robbery: call before the interview. The first account matters.',
    },
    related: ['violent-crimes', 'gbh', 'knife-crime'],
  },

  {
    parentSlug: 'violent-crimes',
    slug: 'armed-robbery',
    title: 'Armed Robbery',
    heroHeading: 'Armed Robbery Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'In England and Wales, armed robbery is a robbery charge where a weapon is alleged, often alongside a separate firearm or weapon count, and Astons Law Chambers can take that defence under Direct Access on a suitable private case.',
    metaTitle: 'Armed Robbery Defence Lawyers in London',
    metaDescription:
      'How weapon and firearm counts affect a robbery charge in England and Wales. Call Astons Law Chambers on 07922 247 999 or email info@astonslaw.com.',
    kicker: 'Violent Crimes',
    cardSummary: 'Robbery with a weapon alleged. Firearm counts. Crown Court.',
    definition:
      'Robbery is stealing while using force on someone, or putting them in fear of force, at the time of the theft and in order to steal. It is an offence under section 8 of the Theft Act 1968 and carries a maximum of life imprisonment. There is no separate offence of armed or aggravated robbery. A weapon matters in two ways: it moves the offence up the [sentencing guidelines](/practice-areas/violent-crimes/armed-robbery/sentencing), and it can lead to a separate firearm or weapon charge.',
    situation:
      'An armed robbery allegation means a Crown Court case, often a contested bail hearing, and a real prospect of custody on conviction.',
    detailSections: [
      {
        heading: 'What makes a robbery “armed”',
        paragraphs: [
          'The sentencing guidelines place a robbery in the highest culpability band where a weapon was used to inflict violence, or where a knife, a firearm or an imitation firearm was produced to threaten violence. Producing a different kind of weapon, or threatening violence with a weapon that was never shown, usually places the offence one band lower.',
          'An imitation firearm is anything that looks like a firearm, whether or not it can fire. A replica or a convincing toy can therefore be treated in the same way as a real gun for these purposes.',
        ],
        bullets: [
          'Used to inflict violence: any weapon, highest band.',
          'Knife, firearm or imitation firearm produced to threaten: highest band.',
          'Another weapon produced, or a weapon threatened but not shown: usually the middle band.',
          'The weapon cannot be counted a second time as an aggravating factor once it has set the band.',
        ],
      },
      {
        heading: 'Firearm and weapon charges that may be added',
        paragraphs: [
          'Where a firearm or imitation firearm is alleged, the prosecution may add a count under the Firearms Act 1968. Having a firearm or imitation firearm while committing a robbery (section 17(2)) and carrying one with intent to commit an indictable offence (section 18) each carry a maximum of life. Possessing one with intent to cause fear of violence (section 16A) carries up to 10 years.',
          'Robbery itself has no minimum sentence. A minimum of five years for adults, or three years at 16 or 17, applies only where a separate count involves a prohibited firearm, unless the court finds exceptional circumstances. It does not apply to imitation firearms. Credit for a guilty plea cannot take that count below the minimum.',
          'A knife or other weapon may lead to a separate charge of having a bladed article or an offensive weapon in public.',
        ],
      },
      {
        heading: 'Where the defence usually focuses',
        paragraphs: [
          'The weapon itself is often the first question: whether there was one, what it was, and whether it was actually shown. Whether a gun was real, an imitation or a prohibited weapon can decide which counts are on the indictment and whether any minimum sentence is in play.',
          'Identification comes next. Masks, brief sightings, unclear CCTV and phone location data can each be tested, as can the way any identification procedure was run under PACE Code D.',
          'Where several people are charged, being present is not the same as taking part. The prosecution has to prove that a person intentionally assisted or encouraged the robbery; foreseeing that someone else might use a weapon is not enough on its own. The same question arises where only one person in a group is said to have carried the weapon.',
          'Two narrower points can also matter. Force used after the theft was over, or for a reason unconnected with stealing, is not robbery, though it may be theft and an assault. And a genuine belief in a legal right to the property removes the dishonesty that theft, and so robbery, requires.',
        ],
      },
      {
        heading: 'Sentencing',
        paragraphs: [
          'Where a knife, firearm or imitation firearm is produced, guideline starting points run from four years to 16 years, depending on whether the robbery was in the street or a shop, in a home, or professionally planned, and on the harm caused. Judges may move up or down from the starting point to reflect the facts and the defendant’s circumstances, and credit for a guilty plea comes off afterwards. [How armed robbery sentences are decided](/practice-areas/violent-crimes/armed-robbery/sentencing).',
        ],
      },
    ],
    processHeading: 'How an armed robbery case usually runs',
    process: [
      'Arrest and police interview. The account given at interview can matter later.',
      'Charge, then a first hearing at the Magistrates’ Court. The court decides bail under the ordinary test, weighing the seriousness of the allegation and any risk to witnesses.',
      'The case is sent to the Crown Court, because robbery is indictable only for adults. Under-18s may stay in the youth court unless the case is sent up as a grave crime.',
      'Plea and Trial Preparation Hearing, where the plea is entered and a timetable is set. A defendant held in custody can normally be kept there for up to 182 days before trial unless the court extends the limit.',
      'Prosecution evidence is served, including CCTV, phone data and any forensic work on the weapon.',
      'Trial, or sentence after a guilty plea.',
    ],
    actionsHeading: 'What to have clear early',
    actions: [
      'Every count on the charge sheet, including any firearm or weapon count.',
      'What the weapon is said to have been, and whether one has been recovered.',
      'The CCTV, phone and identification evidence the prosecution relies on.',
      'In a group case, what each person is said to have done.',
      'Age at the date of the alleged offence, which can decide the court and the sentencing guideline.',
      'Bail conditions and the next court date.',
    ],
    faqs: [
      {
        q: 'Is armed robbery a separate offence from robbery?',
        a: 'No. In England and Wales the charge is robbery. A weapon affects where the offence sits in the sentencing guidelines and can lead to a separate firearm or weapon charge.',
      },
      {
        q: 'Does an imitation gun count?',
        a: 'It can. An imitation firearm is anything that looks like a firearm, whether or not it can fire. Producing one to threaten violence places a robbery in the highest culpability band, and having one during a robbery can be charged separately with a maximum of life.',
      },
      {
        q: 'Is there a minimum sentence for armed robbery?',
        a: 'Not for robbery itself. A five-year minimum for adults can apply to a separate count involving a prohibited firearm, unless the court finds exceptional circumstances. It does not apply to imitation firearms.',
      },
      {
        q: 'What if the weapon was never found?',
        a: 'The prosecution can still rely on witness accounts, CCTV and other evidence that a weapon was used or shown. What that evidence actually shows, and how reliable it is, can be tested by the defence.',
      },
      {
        q: 'Can an armed robbery case stay in the Magistrates’ Court?',
        a: 'Not for an adult. Robbery is indictable only, so the case is sent to the Crown Court after the first hearing. Under-18s may be tried in the youth court unless the case is sent to the Crown Court as a grave crime.',
      },
    ],
    policeStation: {
      title: 'Arrested for armed robbery: call before the interview. The first account matters.',
    },
    showInstructBlock: true,
    related: ['robbery', 'knife-crime', 'violent-crimes'],
  },

  {
    parentSlug: 'violent-crimes',
    slug: 'common-assault',
    title: 'Common Assault',
    heroHeading: 'Common Assault Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      "Common assault and battery allegations often turn on disputed accounts, CCTV, and self-defence, and Astons Law Chambers can defend a suitable private case on Direct Access from police interview to the Magistrates' Court.",
    metaTitle: 'Common Assault Defence Lawyers in London',
    metaDescription:
      "Common assault and battery charges are heard in the Magistrates' Court. To discuss the allegation, call Astons Law Chambers on 07922 247 999.",
    kicker: 'Violent Crimes',
    cardSummary: "Common assault and battery allegations. Police interview and Magistrates' Court.",
    definition:
      "Common assault and battery are summary-only offences under the Criminal Justice Act 1988, meaning they are heard in the Magistrates' Court unless linked to a more serious Crown Court charge. Common assault is intentionally or recklessly causing someone to fear immediate unlawful violence, even without physical contact. Battery is intentionally or recklessly applying unlawful force, including a push or slight contact where no injury is caused.",
    situation:
      'An arrest or voluntary interview under caution often follows a domestic dispute, a confrontation in public, or an incident at work. Bail conditions may restrict where a person can live or who they can contact while police enquiries continue.',
    detailSections: [
      {
        heading: 'Time limits and aggravated charges',
        paragraphs: [
          'For most summary-only offences, proceedings must start within six months of the alleged incident. Where the allegation amounts to domestic abuse, the law extends that limit to up to two years from the incident, provided proceedings begin within six months of the report to police.',
          'Where the complainant is an emergency worker acting in the course of their duties, or where the assault is alleged to be racially or religiously aggravated, the offence is triable either way and may be sent to the Crown Court.',
        ],
      },
    ],
    processHeading: 'How a common assault case proceeds',
    processProse: [
      'After an arrest or voluntary interview under caution, police gather witness statements, body-worn video, and any available CCTV before deciding whether to charge or take no further action.',
      "If charged, the first hearing takes place in the Magistrates' Court. Where a not guilty plea is entered, the case is listed for a summary trial before magistrates or a District Judge.",
    ],
    process: [
      'Arrest or voluntary interview under caution',
      'Police gather statements, body-worn video, and CCTV',
      "Magistrates' Court first hearing and summary trial",
    ],
    actionsHeading: 'What the defence examines',
    actionsProse: [
      'The defence tests whether unlawful force or fear of immediate violence occurred, and whether the accused acted in lawful self-defence using reasonable force in the circumstances as they genuinely believed them to be.',
      'Early steps include preserving CCTV, 999 recordings, and body-worn video before they are overwritten, and challenging unreliable witness accounts or disproportionate bail conditions.',
    ],
    actions: [
      'Testing self-defence, accident, and disputed accounts',
      'Preserving CCTV, 999 audio, and body-worn video',
      'Representations on bail conditions and charging decisions',
    ],
    faqs: [
      {
        q: 'Can someone be charged with common assault if there was no physical contact?',
        a: 'Yes. Common assault does not require physical contact if the prosecution can prove the accused intentionally or recklessly caused the other person to fear immediate unlawful violence. Physical contact is charged as battery.',
      },
      {
        q: 'What is the difference between common assault and ABH?',
        a: 'Common assault and battery cover cases with no injury or only minor injuries, such as grazes, scratches, minor bruising, swelling or small surface cuts. Actual bodily harm (ABH) is charged where the injury is more serious, and ABH can be tried in either the Magistrates’ Court or the Crown Court.',
      },
      {
        q: "I've withdrawn my statement. Will the common assault case still go ahead?",
        a: 'It can. The decision to prosecute rests with the Crown Prosecution Service, not the complainant. In domestic cases, prosecutors must review the case after a withdrawal and consider whether it can continue using other evidence, such as 999 calls, body-worn video, CCTV or independent witnesses, and they may consider a witness summons. If there is no longer enough evidence for a realistic prospect of conviction, the case must be dropped.',
      },
      {
        q: 'Can I still contact them while on bail for common assault?',
        a: 'It depends on the bail conditions. Police bail before charge, and court bail after charge, can include conditions limiting who a person may contact. Police can arrest without a warrant where they suspect a condition has been broken, and the contact may also be investigated as a separate offence such as harassment or witness intimidation.',
      },
      {
        q: "What does it mean if I've been released under investigation?",
        a: 'It means a person has been released from the police station without charge, without bail and without a no further action decision, while police continue to investigate. Unlike pre-charge bail, no conditions can be attached and there is no time limit. In domestic cases, statutory guidance says police must give serious consideration to bail with conditions instead.',
      },
      {
        q: 'How long will a common assault conviction stay on my criminal record?',
        a: 'It depends on the sentence and the type of check. For an adult, a fine becomes spent after 12 months, a community order or conditional discharge at the end of the order, and a prison sentence of under a year, including a suspended sentence, 12 months after it ends. Once spent, it no longer appears on a basic DBS check, but standard and enhanced checks still show an adult common assault conviction for 11 years, and always if it led to a prison sentence.',
      },
    ],
    showInstructBlock: true,
    related: ['violent-crimes', 'abh', 'domestic-abuse'],
  },

  // ── DRUG OFFENCES ────────────────────────────────────────────────────────

  {
    parentSlug: 'drug-offences',
    slug: 'possession-with-intent',
    title: 'Possession with Intent to Supply',
    heroHeading: 'Possession with Intent to Supply Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Possession with intent to supply is charged when the prosecution says drugs were meant for other people, not just for personal use.',
    metaTitle: 'Possession with Intent to Supply Lawyers in London',
    metaDescription:
      'Charged with Possession with Intent to Supply (PWITS)? We challenge police intent assumptions and phone evidence to fight for downgrading or acquittal.',
    kicker: 'Drug Offences',
    cardSummary: 'Possession with intent to supply. Intent is the central issue. Magistrates’ or Crown Court.',
    definition:
      'Possession with intent to supply means having a controlled drug with the intention of supplying it to another person. Supply covers sharing or passing on a drug, whether or not any money changes hands. The prosecution must prove both the possession and the intention.',
    situation:
      "The charge is more serious than simple possession, and the sentence depends on the class of drug, the quantity and the role the person played. Most cases can be tried in either the Magistrates' Court or the Crown Court. Some can only go to the Crown Court, for example where a statutory minimum applies for a third drug trafficking offence.",
    detailSections: [
      {
        heading: 'What the prosecution has to prove',
        paragraphs: [
          'The prosecution must prove that the person had the drug in their possession and that they intended to supply it to another person. Both elements must be proved. If the evidence only shows possession, the charge is simple possession, which carries a lower maximum sentence.',
          'The intention must relate to future supply. If the evidence only points to past supply, the prosecution may choose a supply charge instead.',
        ],
      },
      {
        heading: 'How intent is usually inferred',
        paragraphs: [
          'Intent can be proved directly, for example by an admission or by surveillance. More often it is inferred from several factors together. A quantity that is inconsistent with personal use is one. Drugs cut into small portions, or wrapped in foil or film, can suggest they were being prepared for sale. Scales, cutting agents and bags can support that inference, but only where they are not consistent with ordinary domestic use.',
          'Phone and digital evidence is often central. Customer records, phone numbers linked to quantities, and messages about drugs can all point to supply. Cash on its own is not proof of an intention to supply in the future, and a large amount of money may only show past dealing.',
        ],
      },
      {
        heading: 'Sharing drugs with friends',
        paragraphs: [
          "Supply does not need payment or profit, so sharing a drug with friends can still be supply in law. Prosecutors do have guidance for cases where two people buy drugs together and one simply hands over the other's share. In those cases it is undesirable to charge supply, and the person would normally be dealt with as for simple possession.",
          'Making little or no money from a supply points to a lesser role. That can lower the sentence even where the supply charge stands.',
        ],
      },
      {
        heading: 'How sentencing works',
        paragraphs: [
          'Sentencing starts with the class of drug, the quantity and the role. The Sentencing Council guideline for supply and possession with intent sets out how culpability and harm are assessed.',
          "For Class A drugs, the guideline range runs from a high level community order up to 16 years' custody, depending on the role, the harm and the mitigation. The statutory maximum is life. For Class B drugs the range runs from a fine up to 10 years' custody, and for Class C up to 8 years' custody, again depending on the same factors.",
          "A lesser role, such as acting under direction or being pressured or exploited, moves the range down. For a Class A case with a lesser role and category 3 harm, the range is 2 to 4 years and 6 months' custody. Where the harm is category 4, it runs from a high level community order to 3 years' custody.",
          'For convictions on or after 22 March 2026, a prison sentence of 12 months or less must usually be suspended, unless an exception applies. A prison sentence of up to three years can be suspended. Whether a court suspends depends on the class of drug, the quantity, the role and the mitigation.',
        ],
      },
    ],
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
      'A case usually starts with a stop, a vehicle search, or a search of a property where drugs are found alongside items the police link to dealing, such as scales, packaging, cash or a second phone. What the person says at the police station about those items is recorded from the start.',
      "The drugs are then tested to confirm their type and weight, and any seized phones are examined for messages and contacts. The first hearing in the Magistrates' Court decides bail. For most possession with intent cases, the court then decides whether the case stays in the Magistrates' Court or goes to the Crown Court.",
    ],
    actionsHeading: 'How the defence is built',
    actionsProse: [
      'The defence usually starts with intent. Each strand of the evidence, including the quantity, the packaging, the scales, the cash and the messages, can be examined on its own and then as a whole. Where the drugs were held for personal use, even in a larger amount bought to save money, that account can be put forward and tested against the phone and other evidence.',
      'Other points include whether the items can be attributed to the person at all, the forensic evidence on weight and purity, and whether the search was lawful. Where the person was holding drugs under pressure or exploitation, that evidence is raised early, because it bears on both the charge and the sentence.',
    ],
    faqs: [
      {
        q: 'How can the prosecution prove I intended to supply?',
        a: 'Intent is rarely proved by catching someone in the act. It is usually inferred from the surrounding evidence, such as the quantity, individual packaging, scales, cash and messages on a phone. Because the case is built on inference, each part of that evidence can be questioned.',
      },
      {
        q: 'What if I was holding the drugs for someone else?',
        a: 'Holding drugs for another person can still be supply in law, but the circumstances matter a great deal, including whether you were pressured or exploited into doing it. How that is presented can change the charge or the sentence.',
      },
      {
        q: 'What if the drugs were for my own use?',
        a: 'Personal use, even of a larger amount bought in bulk, is a recognised answer to an intent to supply allegation. Whether it succeeds depends on the quantity and the rest of the evidence. If it does, the outcome is usually simple possession rather than supply.',
      },
      {
        q: 'I was only sharing drugs with friends and made no money. Is that still intent to supply?',
        a: "In law, supply includes distributing or sharing drugs and does not require payment or profit, so sharing with friends can still lead to an intent to supply charge. However, prosecutors have guidance that where two people buy drugs together for themselves and one simply hands over the other's share, it should normally be treated as simple possession rather than supply. Even where supply is charged, making little or no money is a factor that points to a lesser role at sentence.",
      },
      {
        q: 'Will I go to prison for possession with intent to supply on a first offence?',
        a: 'It depends heavily on the class of drug, the amount and your role. For Class B drugs such as cannabis, a first offence in a lesser role with a small amount often results in a community order or a short suspended sentence. For Class A drugs, starting points are much higher, so immediate prison is a real risk even on a first offence. For convictions on or after 22 March 2026, courts can suspend a prison sentence of up to 3 years, and must usually suspend one of 12 months or less unless an exception applies. Mitigation and an early guilty plea can both bring the sentence down.',
      },
      {
        q: 'Can I be charged with intent to supply just because police found cash or scales, or a larger amount of drugs?',
        a: 'Police can arrest and prosecutors can charge based on a combination of factors such as quantity, snap bags, scales, cash or phone messages, because intent is usually inferred from the surrounding evidence. However, cash on its own is not proof of an intent to supply in the future, and items like scales or bags only support that inference if they are not consistent with normal domestic or personal use. The prosecution still has to prove beyond reasonable doubt that you intended to supply the drugs, not just that you possessed them.',
      },
    ],
    policeStation: {
      title: 'In custody for possession or supply: call before the interview begins.',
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
      'A supply charge puts the case in the Crown Court and carries a custodial sentence in most circumstances. The most important question is role: organiser, supplier, courier, or street dealer. Role determines the sentencing range and is often where the defence is built. What the defendant did, what they knew, and what they gained from it all form part of the case.',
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
    ],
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
      {
        q: 'Does a positive NRM decision automatically drop my county lines charges?',
        a: 'No, not automatically. Prosecutors must take a positive National Referral Mechanism decision into account when deciding whether to continue a case, but it does not bind the Crown Prosecution Service or give automatic immunity. There still needs to be a link between the exploitation and the offence. If the case goes to trial, the NRM decision itself cannot be used as expert evidence, so the jury decides whether the modern slavery defence applies.',
      },
      {
        q: 'I had no drugs on me, only a phone or I was just driving. Can I still be charged with county lines supply?',
        a: 'Yes. You do not need to be caught holding drugs to be charged with being concerned in the supply of drugs or conspiracy to supply. In county lines cases, prosecutors often rely on phone messages, call data, location records and journeys to link a person to a deal line or a supply network. What matters is what the evidence actually proves about your knowledge and your role, not just whether drugs were found on you.',
      },
      {
        q: 'Will I go to prison for county lines if it is my first offence and I was only a runner?',
        a: 'Prison is a real risk for Class A drug supply even on a first offence, because courts treat supplying directly to users seriously. However, your role makes a big difference. If you performed a limited function under direction, pressure or exploitation, the sentencing guidelines treat that as a lesser role, where starting points for Class A supply are much lower than for organisers. For convictions on or after 22 March 2026, a court can suspend a prison sentence of up to 3 years, and must usually suspend one of 12 months or less unless an exception applies, so strong mitigation and an early guilty plea can sometimes keep a lesser-role first offender out of immediate custody.',
      },
    ],
    policeStation: {
      title: 'Arrested for county lines — signs of exploitation should be raised before the interview.',
    },
    related: ['drug-offences', 'drug-supply', 'possession-with-intent'],
  },

  // ── SEXUAL OFFENCES ───────────────────────────────────────────────────────

  {
    parentSlug: 'sexual-offences',
    slug: 'rape',
    title: 'Rape',
    heroHeading: 'Rape Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Rape cases go from police interview through to a Crown Court jury trial, and a suitable private case can be defended on Direct Access by Astons Law Chambers.',
    metaTitle: 'Rape Defence Lawyers in London',
    metaDescription:
      'Rape charges are tried only in the Crown Court. To ask whether Astons Law Chambers can defend the charge, call 07922 247 999 or email info@astonslaw.com.',
    kicker: 'Sexual Offences',
    cardSummary: 'Indictable-only rape allegations. Police interview, pre-charge advice and trial.',
    definition:
      'Under the Sexual Offences Act 2003, rape is committed where a person intentionally penetrates another person\'s vagina, anus, or mouth with their penis, the other person does not consent, and the accused does not reasonably believe they consent. Rape is an indictable-only offence, so any trial takes place in the Crown Court.',
    situation:
      'A rape allegation usually begins with an arrest or a request to attend a police interview under caution. Phones and other devices may be seized, and pre-charge bail conditions may restrict where a person can live or who they can contact while the investigation continues.',
    detailSections: [
      {
        heading: 'Consent and reasonable belief',
        paragraphs: [
          'Under the Sexual Offences Act 2003, a person consents if they agree by choice and have the freedom and capacity to make that choice. Whether a belief in consent was reasonable is assessed having regard to all the circumstances, including any steps the accused took to check whether the other person consented.',
          'The Act sets out evidential and conclusive presumptions that may apply in specific situations, such as where violence was used or the complainant was asleep or unconscious.',
        ],
      },
    ],
    processHeading: 'How a rape case proceeds',
    processProse: [
      'Following interview under caution, the police investigate and refer the file to the Crown Prosecution Service for a charging decision. Investigations may take many months while digital material and witness accounts are reviewed.',
      "If charged, the defendant makes a brief first appearance in the Magistrates' Court before the case is sent to the Crown Court. A trial is heard before a judge and jury.",
    ],
    process: [
      'Interview under caution and police investigation',
      'CPS charging decision',
      "First appearance in the Magistrates' Court, then Crown Court trial",
    ],
    actionsHeading: 'What the defence examines',
    actionsProse: [
      "The defence reviews the prosecution case in detail, including the complainant's video-recorded interview and digital messages around the alleged incident. Where relevant third-party records exist, disclosure may be sought through the proper process.",
      'Where the evidence does not meet the CPS charging test, the defence may make written pre-charge representations to the police and CPS.',
    ],
    actions: [
      "Review of the complainant's recorded interview and messages",
      'Third-party disclosure requests',
      'Pre-charge representations',
    ],
    faqs: [
      {
        q: 'Should legal advice be taken before a rape interview?',
        a: 'An interview under caution is recorded and may be played at trial. Advice beforehand allows police disclosure to be reviewed and a decision to be made on how to answer questions.',
      },
      {
        q: "Can the complainant's sexual history be raised at trial?",
        a: "Only with the court's permission. The defence must make a formal application, and the court allows questions or evidence about previous sexual behaviour only in limited circumstances set by statute.",
      },
      {
        q: 'Does a defendant have anonymity in a rape case?',
        a: 'An adult defendant has no automatic statutory anonymity once charged. Under the Sexual Offences (Amendment) Act 1992, the complainant has lifelong anonymity from the moment an allegation is made.',
      },
    ],
    showInstructBlock: true,
    related: ['sexual-offences', 'sexual-assault', 'historic-allegations'],
  },

  {
    parentSlug: 'sexual-offences',
    slug: 'sexual-assault',
    title: 'Sexual Assault',
    heroHeading: 'Sexual Assault Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Sexual assault charges often turn on whose account is believed, so Astons Law Chambers examines the evidence behind each account in suitable private Direct Access cases.',
    metaTitle: 'Sexual Assault Defence Lawyers in London',
    metaDescription:
      "A sexual assault charge may stay in the Magistrates' Court or go to the Crown Court. To discuss the allegation, call Astons Law Chambers on 07922 247 999.",
    kicker: 'Sexual Offences',
    cardSummary: "Either-way sexual assault allegations in the Magistrates' and Crown Court.",
    definition:
      'Under the Sexual Offences Act 2003, sexual assault is committed where a person intentionally touches another person, the touching is sexual, the other person does not consent, and the accused does not reasonably believe they consent. The touching can be with any part of the body or with an object.',
    situation:
      'Police may arrest a suspect at the scene or invite them to a voluntary interview under caution later. Pre-charge bail conditions may restrict contact with colleagues or family members while enquiries continue.',
    detailSections: [
      {
        heading: 'Where the case is heard',
        paragraphs: [
          "Sexual assault is an either-way offence. If charged, the case starts in the Magistrates' Court, which decides whether the allegation is suitable to be tried there or must be sent to the Crown Court. At present, where the magistrates decide the case can be tried in their court, the defendant can still choose trial by jury in the Crown Court.",
        ],
      },
      {
        heading: 'Notification requirements',
        paragraphs: [
          'Depending on the sentence and the ages of the defendant and the complainant, a conviction for sexual assault may trigger notification requirements under Part 2 of the Sexual Offences Act 2003.',
        ],
      },
    ],
    processHeading: 'How a sexual assault case proceeds',
    processProse: [
      'After an interview under caution, the police gather available CCTV and witness statements before deciding whether to refer the case to the CPS. The CPS then decides whether there is enough evidence to charge.',
    ],
    process: [
      'Interview under caution',
      'Police gather CCTV and witness statements',
      'CPS charging decision',
    ],
    actionsHeading: 'What the defence examines',
    actionsProse: [
      'The defence examines whether the alleged touching took place and whether it was intentional and sexual. It also tests whether the complainant consented or the accused reasonably believed they consented.',
      'CCTV footage and contemporaneous messages are often central to testing an account and may be lost if not preserved early. Where appropriate, the defence makes pre-charge representations to the police or CPS.',
    ],
    actions: [
      'Testing each element of the offence',
      'Early preservation of CCTV and messages',
      'Pre-charge representations',
    ],
    faqs: [
      {
        q: 'Does touching over clothing count as sexual assault?',
        a: 'Yes. Under the Sexual Offences Act 2003, touching includes touching through clothing, provided the prosecution can prove the other elements of the offence.',
      },
      {
        q: 'Is legal advice needed before a voluntary interview about sexual assault?',
        a: 'The interview is often the first time a suspect gives an account of the disputed event, and it is recorded under caution. Reviewing police disclosure beforehand shows what is alleged and what evidence officers say they hold.',
      },
    ],
    showInstructBlock: true,
    related: ['sexual-offences', 'rape', 'historic-allegations'],
  },

  {
    parentSlug: 'sexual-offences',
    slug: 'indecent-images',
    title: 'Indecent Images',
    heroHeading: 'Indecent Images Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'After devices are seized, the forensic report often shapes an indecent images case, and from that point Astons Law Chambers can take a suitable private case to any court hearing.',
    metaTitle: 'Indecent Images Defence Lawyers in London',
    metaDescription:
      'After devices are seized, ask Astons Law Chambers to review the forensic report on 07922 247 999 or at info@astonslaw.com.',
    kicker: 'Sexual Offences',
    cardSummary: 'Indecent images allegations. Device seizures, forensic review and court defence.',
    definition:
      'Indecent images offences cover taking, making, distributing, showing, or possessing indecent photographs or pseudo-photographs of a child under 18. The main offences sit under the Protection of Children Act 1978 and the Criminal Justice Act 1988. Both are triable either way.',
    situation:
      'Forensic examination of seized devices may take many months. During that time a person may be on bail with restrictions on internet use or contact with children.',
    detailSections: [
      {
        heading: 'What making and possession mean',
        paragraphs: [
          'In law, "making" is interpreted broadly and may include downloading an image or opening an attachment, even if the file was later deleted. "Possession" requires that the images were within a person\'s custody or control and that they knew they possessed them.',
          'Statutory defences exist under both Acts, including where a person had not seen the images and had no cause to suspect they were indecent. The 1988 Act also covers an image that was unsolicited and not kept for an unreasonable time.',
        ],
      },
      {
        heading: 'How the guideline sorts images',
        paragraphs: [
          'The Sentencing Council guideline places images in one of three categories according to the activity shown, with Category A the most serious. Simple downloading is treated as possession for sentencing purposes. From 29 June 2026, grooming is a statutory aggravating factor where it applies.',
        ],
      },
    ],
    processHeading: 'How an indecent images investigation proceeds',
    processProse: [
      'After devices are seized, police may hold an initial interview under caution. Suspects are often released on bail or under investigation while forensic examination is completed, with a further interview once reports are ready.',
      "If charged, the case starts in the Magistrates' Court and may remain there or be sent to the Crown Court depending on the category and alleged conduct.",
    ],
    process: [
      'Device seizure and initial interview',
      'Bail or release under investigation during forensic examination',
      "Further interview, then Magistrates' Court or Crown Court",
    ],
    actionsHeading: 'What the defence examines',
    actionsProse: [
      'The defence reviews the forensic report, including file paths and who used each device. Attribution needs close attention where a device or network was shared.',
      'Where a conviction or guilty plea occurs, the defence addresses the categorisation of images and the scope of any proposed Sexual Harm Prevention Order so that restrictions on work or devices are proportionate.',
    ],
    actions: [
      'Review of the forensic report and attribution',
      'Categorisation of images',
      'Scope of any Sexual Harm Prevention Order',
    ],
    faqs: [
      {
        q: 'Should legal advice be taken before an indecent images interview?',
        a: 'Anything said in interview may later be compared with what the forensic examination finds. Advice beforehand allows police disclosure to be reviewed before any questions are answered.',
      },
      {
        q: 'Can a person be charged if images were deleted or in a cache?',
        a: 'The prosecution would have to prove knowledge and, for possession, custody or control. Deleted or cached files raise technical questions that a defence forensic review can examine.',
      },
    ],
    showInstructBlock: true,
    related: ['sexual-offences', 'sexual-assault', 'criminal-defence'],
  },

  {
    parentSlug: 'sexual-offences',
    slug: 'historic-allegations',
    title: 'Historic Allegations',
    heroHeading: 'Historic Sexual Offence Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Where the events happened years or decades ago, surviving records and witnesses decide much of the case, which Astons Law Chambers can examine on a suitable private Direct Access basis.',
    metaTitle: 'Historic Sexual Offence Defence Lawyers in London',
    metaDescription:
      'For events years ago, call Astons Law Chambers on 07922 247 999 to ask whether the records and witnesses can still be tested.',
    kicker: 'Sexual Offences',
    cardSummary: 'Non-recent sexual offence allegations. Voluntary interviews and Crown Court.',
    definition:
      'Historic (or non-recent) sexual offence allegations are complaints about conduct said to have taken place years or decades earlier.',
    situation:
      'Because the events are said to have happened long ago, memories may have faded and witnesses or records may no longer exist. Reviewing police disclosure before a voluntary interview under caution reduces the risk of guessing when memory and old records are incomplete.',
    detailSections: [
      {
        heading: 'Which law and sentence applies',
        paragraphs: [
          'Allegations are charged under the law in force at the time the conduct is said to have occurred. Pre-May 2004 allegations are often charged under the Sexual Offences Act 1956, and later allegations under the Sexual Offences Act 2003.',
          "Under the Sentencing Council's historical sexual offences principles, a court sentences under the regime in force today, capped at the maximum sentence available at the date of the alleged offence. Where the accused was under 18 at the time of the alleged offence, courts take as their starting point the sentence likely to have been imposed on a child at that time. Certain historic offences, including rape and indecent assault under the 1956 Act, are excluded from the Sentencing Act 2026 early-release changes.",
        ],
      },
    ],
    processHeading: 'How a historic allegation proceeds',
    processProse: [
      'Police may begin by inviting the suspect to a voluntary interview under caution rather than making an immediate arrest. Officers may ask detailed questions about events from many years earlier.',
      'After interview, the investigation may continue for months while officers trace witnesses and request historic records before referring the file to the CPS.',
    ],
    process: [
      'Voluntary interview under caution',
      'Police trace witnesses and historic records',
      'File referred to the CPS',
    ],
    actionsHeading: 'What the defence examines',
    actionsProse: [
      'The defence examines what documentary evidence still exists, such as employment or medical records, and identifies what material has been lost over time.',
      'Inconsistencies across accounts and the circumstances in which the allegation came to light are assessed closely.',
    ],
    actions: [
      'Surviving documentary evidence',
      'Material lost over time',
      'Inconsistencies and how the allegation came to light',
    ],
    faqs: [
      {
        q: 'Is there a time limit for historic sexual offence allegations?',
        a: 'There is no general statutory time limit for prosecuting indictable-only or either-way sexual offences in England and Wales. For some conduct before 1 May 2004, the older law set a shorter limit for certain offences.',
      },
      {
        q: 'What if key witnesses or documents from the time no longer exist?',
        a: 'The defence identifies missing records and witnesses and assesses how their absence affects the reliability of the prosecution case. In rare cases where a fair trial is no longer possible, the court may be asked to stay proceedings.',
      },
    ],
    showInstructBlock: true,
    related: ['sexual-offences', 'rape', 'sexual-assault'],
  },

  {
    parentSlug: 'sexual-offences',
    slug: 'grooming',
    title: 'Grooming',
    heroHeading: 'Grooming Defence Lawyers',
    heroLocationPill: 'London and UK',
    heroLead:
      'Grooming allegations usually rest on chat logs, device data, and whether the accused reasonably believed the other person was 16 or over, all of which Astons Law Chambers can test on a suitable private Direct Access case.',
    metaTitle: 'Grooming Defence Lawyers in London',
    metaDescription:
      'After a grooming arrest or decoy investigation, ask Astons Law Chambers to review the chat logs on 07922 247 999 or at info@astonslaw.com.',
    kicker: 'Sexual Offences',
    cardSummary: 'Meeting a child after grooming and sexual communication allegations.',
    definition:
      'Under the Sexual Offences Act 2003, grooming covers two main offences. Meeting a child following sexual grooming applies where an adult communicates with or meets someone under 16 on one or more occasions and then meets, travels to meet, or arranges to meet them intending to commit a sexual offence. Sexual communication with a child applies where an adult intentionally sends a sexual message to someone under 16, or encourages one, for sexual gratification. Both offences are triable either way.',
    situation:
      'Investigations often begin with an arrest, a home search, and the seizure of phones or computers. Pre-charge bail conditions may restrict internet access or contact with children while devices are examined.',
    detailSections: [
      {
        heading: 'Undercover and decoy investigations',
        paragraphs: [
          'Some allegations arise from undercover police operations or online decoy groups where no real child was involved. Prosecutors may still bring an attempt charge if they say the accused believed they were communicating with someone under 16.',
          'In decoy cases, the defence examines how the online profile was presented, who initiated the sexual content, and whether the full chat history has been preserved without edits or omissions.',
        ],
      },
      {
        heading: 'Reasonable belief as to age and intent',
        paragraphs: [
          'For both offences, the prosecution would have to prove that the accused did not reasonably believe the other person was 16 or over. For a meeting charge, it would also have to prove an intention to commit a sexual offence, and for sexual communication, that the message was sent for sexual gratification.',
        ],
      },
    ],
    processHeading: 'How a grooming investigation proceeds',
    processProse: [
      'After arrest or a voluntary interview under caution, police examine seized devices and platform records before referring the file to the Crown Prosecution Service for a charging decision.',
      "If charged, the case starts in the Magistrates' Court and may stay there or be sent to the Crown Court depending on the alleged conduct.",
    ],
    process: [
      'Arrest or voluntary interview under caution',
      'Forensic examination of devices and platform records',
      "CPS charging decision, then Magistrates' Court or Crown Court",
    ],
    actionsHeading: 'What the defence examines',
    actionsProse: [
      'The defence reviews the complete message thread, account attribution, and any evidence about how the other person described their age. Where a decoy group was involved, the reliability and admissibility of their material are scrutinised.',
      'Where a conviction or guilty plea occurs, the defence addresses notification requirements under Part 2 of the Sexual Offences Act 2003 and the scope of any proposed Sexual Harm Prevention Order so that restrictions on work or devices remain proportionate.',
    ],
    actions: [
      'Full review of chat logs and account attribution',
      'Scrutiny of decoy or undercover material',
      'Representations on notification and Sexual Harm Prevention Orders',
    ],
    faqs: [
      {
        q: 'Can someone be charged with grooming if no real child was involved?',
        a: 'Yes. Where the other person was an adult undercover officer or a decoy, the prosecution may charge an attempt to commit the offence, provided it can prove the accused believed the person was under 16 and intended the prohibited conduct.',
      },
      {
        q: 'Does a grooming charge require an actual meeting to have taken place?',
        a: 'No. Travelling with the intention of meeting, or arranging a meeting after prior communication, can be enough for the meeting offence. Sexual communication with a child requires no meeting at all.',
      },
    ],
    showInstructBlock: true,
    related: ['sexual-offences', 'indecent-images', 'sexual-assault'],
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

export const grandchildPracticeAreas: GrandchildPracticeArea[] = [
  {
    parentSlug: 'violent-crimes',
    parentSubSlug: 'armed-robbery',
    slug: 'sentencing',
    title: 'Armed Robbery Sentencing',
    heroHeading: 'Armed Robbery Sentencing',
    heroLocationPill: 'England and Wales',
    heroLead:
      'How judges in England and Wales reach a sentence for robbery with a weapon, and how Astons Law Chambers can present mitigation under Direct Access on a suitable private case.',
    metaTitle: 'Armed Robbery Sentences in England and Wales',
    metaDescription:
      'How judges sentence armed robbery in England and Wales. To discuss mitigation, call Astons Law Chambers on 07922 247 999 or email info@astonslaw.com.',
    kicker: 'Armed Robbery',
    cardSummary: 'Guideline starting points, plea credit, youth sentencing.',
    definition:
      'Robbery carries a maximum of life imprisonment and has no minimum sentence. Judges must follow one of three Sentencing Council guidelines, chosen by where and how the robbery happened, unless that would be contrary to the interests of justice. All three were last updated on 5 October 2026; the starting points did not change.',
    situation:
      'A weapon usually places a robbery in the top band of the guideline. From there, the harm caused, the wider facts and the defendant’s own circumstances may move the figure up or down. Whether a weapon was produced, what it was and how much harm was caused decide the category. Those facts are often worth contesting before any figure is discussed.',
    detailSections: [
      {
        heading: 'Which guideline applies',
        paragraphs: [
          'The court first decides which of the three guidelines fits the facts.',
        ],
        bullets: [
          'Street and less sophisticated commercial: robberies in public places, taxis and public transport, and unsophisticated robberies of shops or businesses.',
          'Dwelling: robberies in a home.',
          'Professionally planned commercial: robberies with a significant degree of planning, sophistication or organisation.',
        ],
      },
      {
        heading: 'Culpability and harm',
        paragraphs: [
          'Culpability has three bands. The highest covers a weapon used to inflict violence, a knife, firearm or imitation firearm produced to threaten violence, very significant force, and hostility towards the victim based on a protected characteristic; the dwelling and professionally planned guidelines add a leading role in a group and abuse of position. The middle band covers another weapon produced, a weapon threatened but not shown, and a significant role in a group. The lowest covers minimal force, involvement through coercion or exploitation, and a linked mental or learning disability.',
          'Harm also has three categories, from serious physical or psychological harm, or a serious effect on a business, down to little or no harm. In the dwelling and professionally planned guidelines the value targeted counts too.',
        ],
      },
      {
        heading: 'Starting points where a weapon is involved',
        paragraphs: [
          'Where a knife, firearm or imitation firearm is produced, or any weapon is used to inflict violence, the starting points are:',
        ],
        bullets: [
          'Street or less sophisticated commercial: four years where harm is minimal, five years in other cases, eight years where harm is serious. Range three to 12 years.',
          'Dwelling: five, eight or 13 years. Range four to 16 years.',
          'Professionally planned commercial: five, nine or 16 years. Range four to 20 years.',
          'Where a weapon is threatened but not shown, or a different weapon is produced, the case usually falls in the middle band, with starting points from two to nine years.',
          'The guidelines allow for sentences above the top of the range: in a dwelling robbery with extremely serious violence, and in professionally planned robberies involving multiple offences or a particularly serious conspiracy.',
        ],
      },
      {
        heading: 'What may move the sentence up or down',
        paragraphs: [
          'After setting the starting point, the judge looks at other factors. Factors that may increase the sentence include relevant previous convictions, offending on bail or licence, targeting a vulnerable victim, significant planning, restraining the victim, and concealing identity. In a dwelling robbery, a child at home or a victim forced to leave their home can add weight.',
          'Factors that may reduce it include no relevant previous convictions, genuine remorse, good character, age or lack of maturity, a mental disorder not linked to the offence, being a sole or primary carer, and steps taken to address offending. A weapon that has already set the culpability band should not be counted again.',
        ],
      },
      {
        heading: 'Credit for a guilty plea',
        paragraphs: [
          'A guilty plea indicated at the first stage of proceedings, normally the first hearing at which a plea or indication is sought, attracts a reduction of up to one third. After that, the maximum is one quarter, falling to one tenth on the first day of trial, and possibly lower once the trial is under way. If a defendant pleads guilty on a version of events that the judge rejects after hearing evidence, the reduction is normally halved.',
        ],
      },
      {
        heading: 'Suspended, extended and life sentences',
        paragraphs: [
          'For anyone convicted on or after 22 March 2026, a term of 12 months or less must be suspended unless an exception applies, such as a significant risk of harm to someone. A term over 12 months and up to three years may be suspended. With starting points of four years or more where a knife or gun is produced, suspension is open only if mitigation and plea credit bring the final term down to three years or less.',
          'Robbery is a specified violent offence. Where the court finds a significant risk of serious harm from further offending, it may pass an extended sentence, adding up to five years on licence. A life sentence is available where the offence and the risk are serious enough. A further rule applies where a firearm or imitation firearm was involved: for a defendant aged 21 or over, a new offence that would merit 10 years or more, and a previous sentence of 10 years or more for a listed offence, the court must impose life unless that would be unjust.',
        ],
      },
      {
        heading: 'Under-18s',
        paragraphs: [
          'Children are sentenced under a separate guideline. Minimal force, little or no harm, or involvement through coercion may point to a sentence in the community. Very significant force, a knife, firearm or imitation firearm produced, or significant harm may justify custody or an intensive youth rehabilitation order.',
          'Where the court looks at the adult guideline, it may take roughly half to two thirds of the adult sentence for 15 to 17 year olds, and less for younger children. The guideline describes this as a rough guide, not a formula.',
        ],
      },
      {
        heading: 'Other orders, and time already served',
        paragraphs: [
          'The court may also order compensation, and in some weapons cases a Serious Crime Prevention Order. Time spent in custody on remand counts towards the sentence, and a qualifying electronically monitored curfew on bail counts at half a day for each day. How much of the sentence is spent in prison is a separate question, covered in [how much time can be served for armed robbery](/insights/time-served-armed-robbery).',
        ],
      },
    ],
    processHeading: 'How the sentencing hearing usually runs',
    process: [
      'Sentence follows a guilty plea or a conviction at trial. If the plea is on a different version of events from the prosecution’s, the judge may hear evidence to decide which is right.',
      'The court may ask for a pre-sentence report from the Probation Service.',
      'The prosecution sets out the facts and any victim personal statement.',
      'The defence presents mitigation, with any references, reports and documents.',
      'The judge works through the guideline: the category, the starting point, the other factors, plea credit, any risk assessment, and the total where there is more than one offence.',
      'The sentence and the reasons are given in open court.',
    ],
    actionsHeading: 'What can help at a sentencing hearing',
    actions: [
      'Character references from people who know the defendant well.',
      'Evidence of work, study or caring responsibilities.',
      'Medical or mental health evidence, where relevant to the offence or to custody.',
      'Steps taken since the offence, such as courses, treatment or work.',
      'A written basis of plea, if the plea is on agreed facts different from the prosecution’s case.',
    ],
    faqs: [
      {
        q: 'What is the sentence for armed robbery?',
        a: 'There is no fixed sentence. In England and Wales, where a knife, gun or imitation gun is produced, guideline starting points run from four to 16 years, and the maximum is life. Judges may go above or below a starting point depending on the facts and the defendant.',
      },
      {
        q: 'What is the minimum sentence for armed robbery?',
        a: 'Robbery has no minimum sentence. A separate count involving a prohibited firearm can carry a five-year minimum for adults, unless the court finds exceptional circumstances.',
      },
      {
        q: 'Can an armed robbery sentence be suspended?',
        a: 'Only if the final term is three years or less. Because starting points where a knife or gun is produced begin at four years, that usually depends on strong mitigation and plea credit.',
      },
      {
        q: 'How much does a guilty plea reduce the sentence?',
        a: 'Up to one third if the plea is indicated at the first stage. After that, up to one quarter, falling to one tenth on the first day of trial.',
      },
      {
        q: 'How much of the sentence is spent in prison?',
        a: 'For most fixed sentences under seven years, release on licence is at the one-third point. For seven years or more, it is at the halfway point. See [how much time can be served for armed robbery](/insights/time-served-armed-robbery).',
      },
    ],
    policeStation: undefined,
    showInstructBlock: true,
    related: ['armed-robbery', 'robbery', 'violent-crimes'],
  },
]

export function getGrandchildPracticeArea(
  parentSlug: string,
  parentSubSlug: string,
  slug: string,
): GrandchildPracticeArea | undefined {
  return grandchildPracticeAreas.find(
    (a) =>
      a.parentSlug === parentSlug &&
      a.parentSubSlug === parentSubSlug &&
      a.slug === slug,
  )
}
