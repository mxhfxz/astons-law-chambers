import { heroMedia } from '@/lib/hero-media'

/** Info control on lead-hero media — shows CC attribution text (user 2026-12-05). */
export function HeroMediaAttribution() {
  return (
    <details className="hero__media-attribution">
      <summary className="hero__media-attribution-btn" aria-label="Hero image attribution">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <use href="#i-info" />
        </svg>
      </summary>
      <p className="hero__media-attribution-text" role="note">
        {heroMedia.attribution}
      </p>
    </details>
  )
}