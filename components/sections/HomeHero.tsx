import { homeHero } from '@/lib/home-hero'
import { LeadHeroCtas } from '@/components/sections/LeadHeroCtas'
import { LeadHeroMediaPanel } from '@/components/sections/LeadHeroMediaPanel'

/**
 * Homepage Hero — media | light content panel (styleguide HomeHero).
 * Desktop: Book + "Or call [number]" line. Mobile: Call Now (tel:) + book text link.
 * Trust badges live in HomeCharmBar under the hero. Copy from lib/home-hero.ts only.
 * Red emergency strip is sticky #policeBanner in the header (not under-nav).
 */
export function HomeHero() {
  return (
    <section className="hero hero--image hero--lead" data-home-hero>
      <div className="hero__panel hero__panel--content">
        <div className="hero__panel-inner">
          <h1 className="hero-h1-split fluid-h1 font-semibold tracking-tight2 text-navy-950">
            <span>{homeHero.brand}</span>{' '}
            <span className="hero-location-pill">
              {homeHero.heading}
            </span>
          </h1>
          <p className="mt-6 fluid-lead text-navy-700 max-w-prose">
            {homeHero.lead[0]}
          </p>
          <p className="mt-2 fluid-lead text-navy-700 max-w-prose">
            {homeHero.lead[1]}
          </p>

          <LeadHeroCtas trackLocation="hero" />
        </div>
      </div>

      <LeadHeroMediaPanel fetchPriority="high" />
    </section>
  )
}