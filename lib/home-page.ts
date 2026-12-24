/**
 * Rebuilt homepage copy (2026-12-24). Every string is existing site wording, moved not rewritten;
 * the source is noted beside each. Read-only: change only on Mahfuz's exact new text.
 */
import type { HelpOption } from '@/lib/home-help-form'

export type SituationId = HelpOption['id']

export type HomeReview = { quote: string; name: string }

export const homePage = {
  // H1 restored from the Webflow homepage of March 2026 (Wayback 2026-03-08), Mahfuz's exact text 2026-12-24.
  // "London and UK" (homeHero.heading) stays inside the H1; the title tag is unchanged.
  heroHeading: 'Secure Your Defence. Protect Your Future.',
  // DRAFTS shown on localhost for Mahfuz's approval (2026-12-24, .project/solicitor-search-2026-12-24/drafts.md).
  // Picked on evidence, not tested. Replace with his exact text before shipping.
  heroLead: 'Instruct a barrister directly instead of a solicitor. Available 24/7 for police station support.', // draft 1B
  // existing wording, authorised-to-conduct-litigation.html
  aboutLitigation:
    'A barrister with the litigation extension can carry out litigation tasks a solicitor would normally do, but is regulated by the Bar Standards Board, not the Solicitors Regulation Authority.',
  // existing wording, home.html (draft 3A)
  legalAidRoute:
    'Where legal aid applies, it is available through partner solicitor firms rather than directly from Astons Law Chambers.',
  // Google reviews: exact wording from the public profile, "…" marks a cut. Never reword.
  reviews: [
    {
      quote: 'Called on a Saturday evening panicking. He handled everything with honesty and kindness…',
      name: 'Maddie Richards',
    },
    // LOCAL ONLY gaps, never in a production build. Replace with Mahfuz's pasted review text.
    ...(process.env.NODE_ENV === 'development'
      ? ['Colette May', 'Saya Jamal', 'Riyadh Uddin', 'Mr E'].map((name) => ({
          quote: '[Review text to come]',
          name,
        }))
      : []),
  ] as HomeReview[],
  // About strip links (Mahfuz, 2026-12-24). Every label is existing site wording:
  // footer.html (About, Authorised to conduct litigation, Direct Access), about page (BSB Register entry), hero (4.9 Google Reviews)
  aboutLinks: [
    { href: '/about', label: 'About' },
    {
      href: 'https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html',
      label: "View this practice's BSB Register entry",
      external: true,
    },
    { href: '/authorised-to-conduct-litigation', label: 'Authorised to conduct litigation' },
    { href: '/direct-access', label: 'Direct Access' },
    { href: 'https://share.google/afMXn5mcTqsIlZAaA', label: '4.9 Google Reviews', external: true },
  ] as { href: string; label: string; external?: boolean }[],
  // direct-access / home.html
  steps: {
    heading: 'How instruction works',
    items: [
      {
        title: 'Call or message',
        text: 'A short conversation to outline the situation. For immediate support, call 07922 247 999 now.',
      },
      {
        title: 'Scope and fee',
        text: 'A written client-care letter setting out the work, the fee, and VAT before any instruction is accepted.',
      },
      {
        title: 'Representation',
        text: 'Advice, drafting, and advocacy through to the conclusion of the matter.',
      },
    ],
    // police-station.html
    custody: {
      heading: 'If someone you know is in custody',
      text: 'Find out which police station they are being held at, and ask the custody desk for the custody reference number. Then call 07922 247 999 with those details.',
      link: {
        href: '/guides/first-24-hours-after-arrest',
        label: 'What to do in the first 24 hours after an arrest',
      },
    },
    // legal-aid.html
    bringHeading: 'What to bring to the first call',
    bring: [
      'The custody record or charge sheet, if you have one.',
      'The next hearing date, if a date has been set.',
      'Any correspondence from the police or the court.',
      'A rough timeline of what happened.',
    ],
  },
  // Drafted to Mahfuz's brief, 2026-12-24
  consultation: {
    heading: 'Free initial consultation',
    text: 'On the first call, you explain your situation. Together we assess the best way forward.',
    link: { href: '/legal-aid/eligibility', label: 'See if you may qualify for legal aid' },
  },
  // By charge (Mahfuz, 2026-12-24). Links go straight to each charge page. Evidence: offences-research.md
  offences: {
    heading: 'Offences covered',
    all: { href: '/practice-areas', label: 'See all defence work' },
    groups: [
      {
        title: 'Violent Crimes',
        href: '/practice-areas/violent-crimes',
        charges: [
          { href: '/practice-areas/violent-crimes/common-assault', label: 'Common Assault' },
          { href: '/practice-areas/violent-crimes/abh', label: 'ABH' },
          { href: '/practice-areas/violent-crimes/gbh', label: 'GBH' },
          { href: '/practice-areas/violent-crimes/knife-crime', label: 'Knife Crime' },
          { href: '/practice-areas/violent-crimes/robbery', label: 'Robbery' },
          { href: '/practice-areas/violent-crimes/armed-robbery', label: 'Armed Robbery' },
          { href: '/practice-areas/violent-crimes/domestic-abuse', label: 'Domestic Abuse' },
        ],
      },
      {
        title: 'Drug Offences',
        href: '/practice-areas/drug-offences',
        charges: [
          { href: '/practice-areas/drug-offences/possession-with-intent', label: 'Possession with Intent' },
          { href: '/practice-areas/drug-offences/drug-supply', label: 'Drug Supply' },
          { href: '/practice-areas/drug-offences/county-lines', label: 'County Lines' },
        ],
      },
      {
        title: 'Sexual Offences',
        href: '/practice-areas/sexual-offences',
        charges: [
          { href: '/practice-areas/sexual-offences/sexual-assault', label: 'Sexual Assault' },
          { href: '/practice-areas/sexual-offences/rape', label: 'Rape' },
          { href: '/practice-areas/sexual-offences/historic-allegations', label: 'Historic Allegations' },
          { href: '/practice-areas/sexual-offences/indecent-images', label: 'Indecent Images' },
          { href: '/practice-areas/sexual-offences/grooming', label: 'Grooming' },
        ],
      },
      {
        title: 'Driving Offences',
        href: '/practice-areas/driving-offences',
        charges: [
          { href: '/practice-areas/driving-offences/drink-driving', label: 'Drink Driving' },
          { href: '/practice-areas/driving-offences/drug-driving', label: 'Drug Driving' },
          { href: '/practice-areas/driving-offences/totting-up', label: 'Totting Up' },
          { href: '/practice-areas/driving-offences/exceptional-hardship-special-reasons', label: 'Exceptional Hardship' },
        ],
      },
      {
        title: 'Fraud',
        charges: [{ href: '/practice-areas/fraud', label: 'Fraud & Financial Crime' }],
      },
      {
        title: 'Under 18s',
        charges: [{ href: '/practice-areas/youth-crimes', label: 'Youth Crimes' }],
      },
    ] as { title: string; href?: string; charges: { href: string; label: string }[] }[],
    other: [
      { href: '/practice-areas/criminal-defence', label: 'Criminal Defence' },
      { href: '/police-station-representation', label: 'Police Station Representation' },
      { href: '/practice-areas/inquests', label: 'Inquests' },
    ],
  },
  // home.html final strip
  final: {
    heading: 'Speak to someone today',
    text: 'Available 24/7 for police station representation. Call or WhatsApp any time.',
    whatsapp: 'Message on WhatsApp',
    book: 'Book a call',
  },
} as const
