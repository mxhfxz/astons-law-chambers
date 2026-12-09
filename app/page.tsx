import type { Metadata } from 'next'
import { HomeExpertFormSection } from '@/components/sections/HomeExpertFormSection'
import { HomeHero } from '@/components/sections/HomeHero'
import { LeadHeroCharmStack } from '@/components/sections/LeadHeroCharmStack'
import { readSection } from '@/lib/content'

const HOME_EXPERT_FORM_MARKER = '<!-- data-bind="home-expert-form" -->'

export const metadata: Metadata = {
  title: { absolute: 'Astons Law Chambers | Emergency Criminal Defence Lawyer' },
  description:
    '24/7 police station representation and emergency defence. Astons Law Chambers leverages nearly 20 years of case experience to support you. Call 07922 247 999.',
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
