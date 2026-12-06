import { homeHero } from '@/lib/home-hero'
import { HeroUrgencyBanner } from '@/components/sections/HeroUrgencyBanner'
import { LeadHeroCtas } from '@/components/sections/LeadHeroCtas'
import { LeadHeroMediaPanel } from '@/components/sections/LeadHeroMediaPanel'

/**
 * Homepage Hero — media | light content panel (styleguide HomeHero).
 * Desktop: Book + "Or call [number]" line. Mobile: Call Now (tel:) + book text link.
 * Trust badges live in HomeCharmBar under the hero. Copy from lib/home-hero.ts only.
 */
export function HomeHero() {
  return (
    <section className="hero hero--image hero--lead" data-home-hero>
      <HeroUrgencyBanner />

      <div className="hero__panel hero__panel--content">
        <div className="hero__panel-inner">
          <p className="hero-eyebrow text-xs font-semibold tracking-[0.12em] uppercase text-navy-700">
            {homeHero.heading}
          </p>
          <h1 className="mt-4 fluid-h1 font-semibold tracking-tight2 text-navy-950">
            {homeHero.brand}
          </h1>
          <p className="mt-6 fluid-lead text-navy-700 max-w-prose">
            {homeHero.lead}
          </p>

          <LeadHeroCtas trackLocation="hero" />
        </div>
      </div>

      <LeadHeroMediaPanel fetchPriority="high" />
    </section>
  )
}