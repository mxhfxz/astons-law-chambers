import type { ReactNode } from 'react'
import {
  HomeCharmBar,
  HomeCharmBarLogos,
  HomeCharmBarTicker,
} from '@/components/sections/HomeCharmBar'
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
  return (
    <>
      <div className="hero-lead-fold">
        <div className="hero-lead-fold__hero">{children}</div>
        <HomeCharmBarLogos className="hero-lead-fold__logos" />
      </div>
      <HomeCharmBarTicker slides={slides} className="hero-lead-fold__ticker" />
      <HomeCharmBar slides={slides} />
    </>
  )
}