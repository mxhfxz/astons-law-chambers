'use client'

import { useEffect, useState } from 'react'
import { homeHero } from '@/lib/home-hero'

/**
 * Mobile ≤1023: fixed call pill after the lead hero scrolls out of view.
 * Own chrome (.mobile-hero-call-pill) — not the in-hero .hero-cta--mobile-call.
 * Parks above <footer> via --fab-footer-lift (not sticky over footer).
 */
export function MobileHeroCallPill() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('main .hero--lead')
    if (!hero) return

    const mobileQuery = window.matchMedia('(max-width: 1023px)')
    let observer: IntersectionObserver | undefined

    const syncObserver = () => {
      observer?.disconnect()
      if (!mobileQuery.matches) {
        setVisible(false)
        return
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          setVisible(!entry.isIntersecting)
        },
        { root: null, threshold: 0 },
      )
      observer.observe(hero)
    }

    syncObserver()
    mobileQuery.addEventListener('change', syncObserver)
    return () => {
      mobileQuery.removeEventListener('change', syncObserver)
      observer?.disconnect()
    }
  }, [])

  // Lift the fixed pill above the footer instead of covering it (user 2026-12-05).
  useEffect(() => {
    if (!visible) {
      document.documentElement.style.removeProperty('--fab-footer-lift')
      return
    }

    const footer = document.querySelector('footer')
    if (!footer) return

    const updateLift = () => {
      const footerTop = footer.getBoundingClientRect().top
      const lift = Math.max(0, window.innerHeight - footerTop)
      document.documentElement.style.setProperty('--fab-footer-lift', `${lift}px`)
    }

    updateLift()
    window.addEventListener('scroll', updateLift, { passive: true })
    window.addEventListener('resize', updateLift)
    return () => {
      window.removeEventListener('scroll', updateLift)
      window.removeEventListener('resize', updateLift)
      document.documentElement.style.removeProperty('--fab-footer-lift')
    }
  }, [visible])

  if (!visible) return null

  return (
    <a
      id="mobileHeroCallPill"
      href={homeHero.callHref}
      aria-label={homeHero.callAriaLabel}
      data-track="call_click"
      data-track-location="mobile_hero_call_pill"
      className="mobile-hero-call-pill is-visible"
    >
      <span className="mobile-hero-call-pill__label">{homeHero.callLabel}</span>
    </a>
  )
}
