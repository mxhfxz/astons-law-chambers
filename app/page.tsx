import type { Metadata } from 'next'
import { HomeExpertFormSection } from '@/components/sections/HomeExpertFormSection'
import { HomeHero } from '@/components/sections/HomeHero'
import { LeadHeroCharmStack } from '@/components/sections/LeadHeroCharmStack'
import { readSection } from '@/lib/content'

const HOME_EXPERT_FORM_MARKER = '<!-- data-bind="home-expert-form" -->'

export const metadata: Metadata = {
  title: { absolute: 'Astons Law Chambers | Criminal Defence Experts' },
  description:
    'Free consultation and emergency police station support. Astons Law Chambers offer support for violence, drug offences, fraud and other serious crimes. Call 07922 247 999 for immediate support.',
}

export default function HomePage() {
  const html = readSection('home')
  const idx = html.indexOf(HOME_EXPERT_FORM_MARKER)
  const before = idx === -1 ? html : html.slice(0, idx)
  const after = idx === -1 ? '' : html.slice(idx + HOME_EXPERT_FORM_MARKER.length)

  return (
    <>
      {/* Preload the hero background photo. Homepage-only — keeping this in the
          root layout made every other route fetch an unused image. */}
      <link rel="preload" as="image" href="/images/hero-old-bailey.webp" type="image/webp" />
      <LeadHeroCharmStack>
        <HomeHero />
      </LeadHeroCharmStack>
      <div dangerouslySetInnerHTML={{ __html: before }} />
      <HomeExpertFormSection />
      {after.trim() ? <div dangerouslySetInnerHTML={{ __html: after }} /> : null}
    </>
  )
}
