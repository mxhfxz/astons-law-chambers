import type { Metadata } from 'next'
import { WithCharmBar } from '@/components/sections/WithCharmBar'
import { renderPracticeAreaIndex } from '@/lib/render-practice-area'

export const metadata: Metadata = {
  title: { absolute: 'Criminal Defence Services in London & UK' },
  description:
    'Criminal defence lawyers for violent crimes, drug offences, fraud and driving offences in London and the UK. 24/7 police station support.',
  alternates: { canonical: '/practice-areas' },
}

export default function PracticeAreasPage() {
  return (
    <WithCharmBar html={renderPracticeAreaIndex()} path="/practice-areas" />
  )
}
