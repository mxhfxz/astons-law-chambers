'use client'

import { homeHero } from '@/lib/home-hero'

const calConfig =
  '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}' as const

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
        className="btn btn-lg btn-emergency btn-full hero-cta-call"
      >
        <svg className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <use href="#i-phone" />
        </svg>
        {callLabel}
      </a>
      <a
        href={bookingHref}
        data-cal-link="astonslaw/callback"
        data-cal-namespace="callback"
        data-cal-config={calConfig}
        aria-label={bookingAriaLabel}
        data-track="book_click"
        data-track-location={trackLocation}
        className="btn btn-lg btn-primary btn-full hero-cta-book"
      >
        {bookingLabel}
      </a>
      <p className="hero-cta-book-text text-base text-navy-700 leading-relaxed">
        {bookInline.before}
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
        {bookInline.after}
      </p>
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