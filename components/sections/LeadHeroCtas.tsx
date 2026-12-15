'use client'

import { contact } from '@/lib/contact'
import { homeHero } from '@/lib/home-hero'

const calConfig =
  '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}' as const

function HeroCtaChip() {
  return (
    <span className="hero-cta__chip" aria-hidden="true">
      <svg
        className="hero-cta__chip-icon"
        focusable="false"
        aria-hidden="true"
      >
        <use href="#i-arrow-right" />
      </svg>
    </span>
  )
}

/**
 * Shared HomeHero CTA stack for .hero--lead (TSX routes).
 * HTML sections use lib/lead-hero-chrome.ts via readSection().
 */
export function LeadHeroCtas({
  trackLocation,
  bookingLabel = homeHero.bookingLabel,
}: {
  trackLocation: string
  bookingLabel?: string
}) {
  const {
    callHref,
    callAriaLabel,
    callLabel,
    bookingHref,
    bookingAriaLabel,
    bookInline,
    orCall,
  } = homeHero

  return (
    <div className="mt-8 btn-row hero-cta-stack">
      <a
        href={callHref}
        aria-label={callAriaLabel}
        data-track="call_click"
        data-track-location={trackLocation}
        className="btn btn-lg btn-primary hero-cta--mobile-call hero-cta-call"
      >
        <span className="hero-cta__label">{callLabel}</span>
        <HeroCtaChip />
      </a>
      <a
        href={bookingHref}
        data-cal-link="astonslaw/callback"
        data-cal-namespace="callback"
        data-cal-config={calConfig}
        aria-label={bookingAriaLabel}
        data-track="book_click"
        data-track-location={trackLocation}
        className="btn btn-lg btn-primary hero-cta--with-chip hero-cta-book"
      >
        <span className="hero-cta__label">{bookingLabel}</span>
        <HeroCtaChip />
      </a>
      <div className="hero-cta-book-text mt-8 flex flex-col gap-2 text-base text-navy-700 leading-relaxed">
        <a
          href={bookingHref}
          data-cal-link="astonslaw/callback"
          data-cal-namespace="callback"
          data-cal-config={calConfig}
          aria-label={bookingAriaLabel}
          data-track="book_click"
          data-track-location={`${trackLocation}_book_inline`}
          className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
        >
          {bookInline.label}
        </a>
        <span>
          {bookInline.whatsappBefore}
          <a
            href={contact.whatsappHref}
            aria-label="Message Astons Law Chambers on WhatsApp"
            data-track="whatsapp_click"
            data-track-location={`${trackLocation}_whatsapp_inline`}
            className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
          >
            {bookInline.whatsappLabel}
          </a>
        </span>
      </div>
      <p className="hero-cta-or-call text-base text-navy-700 leading-relaxed">
        {orCall.before}
        <a
          href={callHref}
          aria-label={callAriaLabel}
          data-track="call_click"
          data-track-location={`${trackLocation}_inline`}
          className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
        >
          {orCall.number}
        </a>
        {orCall.after}
      </p>
    </div>
  )
}