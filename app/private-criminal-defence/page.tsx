import type { Metadata } from 'next'
import { readSection } from '@/lib/content'
import { WithCharmBar } from '@/components/sections/WithCharmBar'

export const metadata: Metadata = {
  title: { absolute: 'Astons Law Chambers | Private Criminal Defence Lawyer' },
  description:
    'Fund a criminal case privately and instruct Astons Law Chambers direct on a suitable matter — police station to Crown Court. Call 07922 247 999.',
  alternates: { canonical: '/private-criminal-defence' },
}

const pageUrl = 'https://astonslaw.com/private-criminal-defence'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can I instruct Astons Law Chambers without a solicitor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, where Direct Access is suitable. With a litigation extension, the practice can also take formal litigation steps on the client\u2019s behalf. Suitability is assessed on the first call.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is private criminal defence the same as Direct Access?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Private funding is how the case is paid for. Direct Access is the Bar Standards Board scheme that lets the public instruct a barrister without a solicitor in the middle. Astons Law Chambers uses both on suitable private cases.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Astons Law Chambers offer legal aid for private defence?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Legal aid is arranged through a solicitor firm that holds a Legal Aid Agency contract. Astons Law Chambers does not hold that contract and refers where legal aid applies.',
      },
    },
  ],
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://astonslaw.com' },
    { '@type': 'ListItem', position: 2, name: 'Private Criminal Defence', item: pageUrl },
  ],
}

export default function PrivateCriminalDefencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <WithCharmBar html={readSection('private-criminal-defence')} path="/private-criminal-defence" />
    </>
  )
}
