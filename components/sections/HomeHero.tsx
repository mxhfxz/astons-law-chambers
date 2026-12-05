'use client'

import { useEffect, useRef, useState } from 'react'
import { homeHero } from '@/lib/home-hero'
import { contact } from '@/lib/contact'
import { HeroUrgencyBanner } from '@/components/sections/HeroUrgencyBanner'
import { LeadHeroCtas } from '@/components/sections/LeadHeroCtas'
import { LeadHeroMediaPanel } from '@/components/sections/LeadHeroMediaPanel'

const whatsappHref = `${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappPrefill)}`

/**
 * Homepage Hero — media | light content panel (styleguide HomeHero).
 * Desktop: Book + "Or call [number]" line. Mobile: Call Now (tel:) + book text link.
 * FABs ≤1023 always: More (expand menu) + Call Now pill, stacked vertically.
 * More expands: WhatsApp, booking, contact form, email.
 * Trust badges live in HomeCharmBar under the hero. Copy from lib/home-hero.ts only.
 */
export function HomeHero() {
  const fabsRef = useRef<HTMLDivElement>(null)
  const [mobileFabs, setMobileFabs] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 1023px)')
    const update = () => {
      const on = mobileQuery.matches
      setMobileFabs(on)
      if (!on) setMoreOpen(false)
    }
    update()
    mobileQuery.addEventListener('change', update)
    return () => mobileQuery.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!moreOpen) return
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const root = fabsRef.current
      if (!root) return
      if (e.target instanceof Node && !root.contains(e.target)) setMoreOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('touchstart', onPointer, { passive: true })
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('touchstart', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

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

      <div
        ref={fabsRef}
        className={
          moreOpen && mobileFabs ? 'hero-mobile-fabs is-expanded' : 'hero-mobile-fabs'
        }
        aria-hidden={!mobileFabs}
      >
        <div
          className="hero-mobile-fabs__menu"
          role="menu"
          hidden={!moreOpen}
          id="homeMobileMoreMenu"
        >
          <button
            type="button"
            role="menuitem"
            aria-label={homeHero.messageAriaLabel}
            aria-haspopup="dialog"
            data-open-home-message
            data-track-location="hero_more_menu"
            className="hero-mobile-fabs__menu-item"
            tabIndex={moreOpen && mobileFabs ? 0 : -1}
            onClick={() => setMoreOpen(false)}
          >
            Send a Message
          </button>
          <a
            href={contact.calUrl}
            role="menuitem"
            aria-label={homeHero.bookingAriaLabel}
            data-track="book_click"
            data-track-location="hero_more_menu"
            data-cal-link="astonslaw/callback"
            data-cal-namespace="callback"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            className="hero-mobile-fabs__menu-item"
            tabIndex={moreOpen && mobileFabs ? 0 : -1}
            onClick={() => setMoreOpen(false)}
          >
            Book a consultation
          </a>
          <a
            href={whatsappHref}
            role="menuitem"
            aria-label="Message Astons Law Chambers on WhatsApp"
            data-track="whatsapp_click"
            data-track-location="hero_more_menu"
            className="hero-mobile-fabs__menu-item"
            tabIndex={moreOpen && mobileFabs ? 0 : -1}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMoreOpen(false)}
          >
            WhatsApp
          </a>
          <a
            href="mailto:info@astonslaw.com"
            role="menuitem"
            aria-label="Email Astons Law Chambers at info@astonslaw.com"
            data-track-location="hero_more_menu"
            className="hero-mobile-fabs__menu-item"
            tabIndex={moreOpen && mobileFabs ? 0 : -1}
            onClick={() => setMoreOpen(false)}
          >
            Email
          </a>
        </div>

        <div className="hero-mobile-fabs__triggers">
          <button
            type="button"
            className="hero-mobile-fab hero-mobile-fab--more"
            aria-label="More ways to contact Astons Law Chambers"
            aria-haspopup="menu"
            aria-expanded={moreOpen}
            aria-controls="homeMobileMoreMenu"
            data-track-location="hero_more_fab"
            tabIndex={mobileFabs ? 0 : -1}
            onClick={() => setMoreOpen((v) => !v)}
          >
            <svg aria-hidden="true" focusable="false">
              <use href="#i-more-vertical" />
            </svg>
            <span>More</span>
          </button>
          <a
            href={homeHero.callHref}
            aria-label={homeHero.callAriaLabel}
            data-track="call_click"
            data-track-location="hero_call_fab"
            className="hero-mobile-fab hero-mobile-fab--call"
            tabIndex={mobileFabs ? 0 : -1}
          >
            <svg aria-hidden="true" focusable="false">
              <use href="#i-phone" />
            </svg>
            <span>{homeHero.callLabel}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
