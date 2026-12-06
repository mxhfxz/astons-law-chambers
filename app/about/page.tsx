import type { Metadata } from 'next'
import { readSection } from '@/lib/content'
import { WithCharmBar } from '@/components/sections/WithCharmBar'

export const metadata: Metadata = {
  title: { absolute: 'About Astons Law Chambers | Direct Access Criminal Barrister' },
  description:
    'Specialist criminal defence barrister in London offering Direct Access and Legal Aid. Expert representation from the police station to the Crown Court.',
  alternates: { canonical: '/about' },
}

const pageUrl = 'https://astonslaw.com/about'

// About page: Person (profile) + BreadcrumbList only.
// knowsAbout / OfferCatalog removed — not Google LocalBusiness/Organization
// recommended fields (scrub 2026-12-04). Global LegalService stays in layout.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://astonslaw.com/#principal',
  name: 'Ghulam Humayun',
  jobTitle: 'Barrister',
  worksFor: { '@id': 'https://astonslaw.com/#organization' },
  sameAs: [
    'https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html',
    'https://solicitors.lawsociety.org.uk/person/13176/ghulam-humayun',
  ],
  url: pageUrl,
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://astonslaw.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: pageUrl },
  ],
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <WithCharmBar html={readSection('about')} path="/about" />
    </>
  )
}
