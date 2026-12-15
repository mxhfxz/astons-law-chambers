import { contact } from '@/lib/contact'
import { heroMedia } from '@/lib/hero-media'
import { homeHero } from '@/lib/home-hero'

const CAL_CONFIG = '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'

const HERO_CTA_CHIP_HTML = `<span class="hero-cta__chip" aria-hidden="true"><svg class="hero-cta__chip-icon" focusable="false" aria-hidden="true"><use href="#i-arrow-right"/></svg></span>`

/** Sitewide lead-hero media panel markup (HTML fragments in content/sections/). */
function escapeHtmlAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
}

export function heroMediaPanelHtml(): string {
  const { src, alt, width, height, attribution } = heroMedia
  const attr = escapeHtmlAttr(attribution)
  return `<div class="hero__panel hero__panel--media">
        <img class="hero__media-img" src="${src}" alt="${alt}" width="${width}" height="${height}" decoding="async" fetchpriority="high" />
        <details class="hero__media-attribution">
          <summary class="hero__media-attribution-btn" aria-label="Hero image attribution">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-info"/></svg>
          </summary>
          <p class="hero__media-attribution-text" role="note">${attr}</p>
        </details>
      </div>`
}

/** HomeHero CTA stack — same classes/structure on every .hero--lead (non-home keeps page-specific track loc). */
export function leadHeroCtaStackHtml(
  trackLocation: string,
  bookingLabel: string = homeHero.bookingLabel,
): string {
  const {
    callHref,
    callAriaLabel,
    callLabel,
    bookingHref,
    bookingAriaLabel,
    bookInline,
    orCall,
  } = homeHero
  const inlineLoc = `${trackLocation}_book_inline`
  const orCallLoc = `${trackLocation}_inline`

  return `              <div class="mt-8 btn-row hero-cta-stack">
                <a href="${callHref}" aria-label="${callAriaLabel}" data-track="call_click" data-track-location="${trackLocation}" class="btn btn-lg btn-primary hero-cta--mobile-call hero-cta-call">
                  <span class="hero-cta__label">${callLabel}</span>
                  ${HERO_CTA_CHIP_HTML}
                </a>
                <a href="${bookingHref}" data-cal-link="astonslaw/callback" data-cal-namespace="callback" data-cal-config='${CAL_CONFIG}' aria-label="${bookingAriaLabel}" data-track="book_click" data-track-location="${trackLocation}" class="btn btn-lg btn-primary hero-cta--with-chip hero-cta-book">
                  <span class="hero-cta__label">${bookingLabel}</span>
                  ${HERO_CTA_CHIP_HTML}
                </a>
                <div class="hero-cta-book-text mt-8 flex flex-col gap-2 text-base text-navy-700 leading-relaxed">
                  <a href="${bookingHref}" data-cal-link="astonslaw/callback" data-cal-namespace="callback" data-cal-config='${CAL_CONFIG}' aria-label="${bookingAriaLabel}" data-track="book_click" data-track-location="${inlineLoc}" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${bookInline.label}</a>
                  <span>${bookInline.whatsappBefore}<a href="${contact.whatsappHref}" aria-label="Message Astons Law Chambers on WhatsApp" data-track="whatsapp_click" data-track-location="${trackLocation}_whatsapp_inline" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${bookInline.whatsappLabel}</a></span>
                </div>
                <p class="hero-cta-or-call text-base text-navy-700 leading-relaxed">
                  ${orCall.before}<a href="${callHref}" aria-label="${callAriaLabel}" data-track="call_click" data-track-location="${orCallLoc}" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${orCall.number}</a>${orCall.after}
                </p>
              </div>`
}

function normalizeTrackLocation(block: string): string {
  const m = block.match(/data-track-location="([^"]+)"/)
  if (!m) return 'page_hero'
  let loc = m[1]
  if (loc.endsWith('_book_inline')) loc = loc.slice(0, -'_book_inline'.length)
  else if (loc.endsWith('_inline')) loc = loc.slice(0, -'_inline'.length)
  return loc
}

function bookingLabelFromBlock(block: string): string {
  const m = block.match(
    /class="[^"]*hero-cta-book[^"]*"[^>]*>[\s\S]*?<span class="hero-cta__label">([^<]+)<\/span>/,
  ) ?? block.match(/class="[^"]*hero-cta-book[^"]*"[^>]*>\s*([^<]+)/)
  return m?.[1]?.trim() || homeHero.bookingLabel
}

/** Align static section heroes with HomeHero (media + CTA stack). */
export function patchLeadHeroHtml(html: string): string {
  if (!html.includes('hero--lead')) return html

  html = html.replace(
    /<div class="hero__panel hero__panel--media"[^>]*>[\s\S]*?<\/div>/g,
    heroMediaPanelHtml(),
  )

  html = html.replace(
    /<div class="mt-8 btn-row hero-cta-stack">[\s\S]*?<\/div>/g,
    (block) => leadHeroCtaStackHtml(normalizeTrackLocation(block), bookingLabelFromBlock(block)),
  )

  html = html.replace(
    /\s*<p class="mt-3 text-sm text-navy-700">Call for 24\/7 police station representation now<\/p>/g,
    '',
  )

  return html
}