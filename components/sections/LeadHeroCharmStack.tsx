import type { ReactNode } from 'react'
import { HeroTrustBand } from '@/components/sections/HeroTrustBand'
import { homeCharmSlides, type CharmSlide } from '@/lib/home-charm'

/**
 * Mobile ≤1023: hero-lead-fold = 100dvh − sticky nav − in-flow #policeBanner; logos above fold; ticker next.
 * Desktop ≥1024: logos + ticker in .home-charm-bar--desktop (unchanged strip).
 *
 * 2026-12-05: Always wrap the hero in .hero-lead-fold__hero so Home (direct
 * <section.hero>) and HTML pages (WithCharmBar inject) share one fill recipe.
 * Do not pass the hero as a bare fold child — that reopens the pale empty band.
 */
export function LeadHeroCharmStack({
  children,
  slides = homeCharmSlides,
}: {
  children: ReactNode
  slides?: readonly CharmSlide[]
}) {
  // Sitewide phase 2 (Mahfuz, 2026-12-24): charm bar removed under sub-page heroes, like Home.
  // HomeCharmBar / Logos / Ticker stay in the codebase; `slides` kept so callers need no change.
  void slides
  return (
    <>
      <div className="hero-lead-fold">
        <div className="hero-lead-fold__hero">{children}</div>
      </div>
      {/* Grey trust band = the photo's floor (Mahfuz, 2026-12-24) */}
      <HeroTrustBand />
    </>
  )
}