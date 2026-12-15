import { homeHero } from '@/lib/home-hero'

/**
 * Legacy under-nav hero urgency strip (retired 2026-12-09).
 * Scroll-away `#policeBanner` in `content/chrome/header.html` is the live red bar;
 * mobile `#policeStickyPill` appears when it leaves the viewport.
 * Kept for styleguide / rollback only — do not remount on product heroes.
 */
export function HeroUrgencyBanner() {
  return (
    <a
      href={homeHero.callHref}
      aria-label={homeHero.callAriaLabel}
      data-track="call_click"
      data-track-location="hero_urgency_banner"
      className="hero-urgency-banner"
    >
      <span className="hero-urgency-banner__desktop">
        {homeHero.leadSupportDesktop}
      </span>
      <span className="hero-urgency-banner__mobile">
        {homeHero.leadSupportMobile}
      </span>
    </a>
  )
}

/** HTML fragment for injection into static section markup (WithCharmBar). */
export function urgencyBannerHtml(): string {
  return [
    `<a href="${homeHero.callHref}" aria-label="${homeHero.callAriaLabel}" data-track="call_click" data-track-location="hero_urgency_banner" class="hero-urgency-banner">`,
    `<span class="hero-urgency-banner__desktop">${homeHero.leadSupportDesktop}</span>`,
    `<span class="hero-urgency-banner__mobile">${homeHero.leadSupportMobile}</span>`,
    `</a>`,
  ].join('')
}
