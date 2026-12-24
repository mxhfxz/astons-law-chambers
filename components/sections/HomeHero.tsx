import { homeHero } from '@/lib/home-hero'
import { LeadHeroCtas } from '@/components/sections/LeadHeroCtas'
import { LeadHeroMediaPanel } from '@/components/sections/LeadHeroMediaPanel'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18A10.97 10.97 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93l3.66-2.83z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  )
}

/**
 * Homepage Hero — media | light content panel (styleguide HomeHero).
 * Desktop + mobile: stacked book/WhatsApp text CTAs; mobile also Call Now (tel:).
 * Home has no charm bar (user 2026-12-24): the Google rating is a pill above the h1 and
 * the regulator line sits under the CTAs. Other pages keep HomeCharmBar.
 * Copy from lib/home-hero.ts only.
 * Red emergency strip is #policeBanner (sticky md+; mobile scroll-away + sticky-police-pill).
 */
export function HomeHero() {
  return (
    <section className="hero hero--image hero--lead" data-home-hero>
      <div className="hero__panel hero__panel--content">
        <div className="hero__panel-inner">
          <div className="home-hero-pills">
            {/* Visual copy only: the h1 below still reads "… London and UK". */}
            <span className="home-hero-pill" aria-hidden="true">
              {homeHero.heading}
            </span>
            <a
              href="https://share.google/afMXn5mcTqsIlZAaA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Astons Law Chambers Google reviews — rated 4.9 out of 5"
              className="home-hero-pill home-hero-pill--reviews"
            >
              <GoogleIcon />
              <strong>4.9</strong>
              <span>Google Reviews</span>
            </a>
          </div>
          <h1 className="hero-h1-split fluid-h1 font-semibold tracking-tight2 text-navy-950">
            <span>{homeHero.brand}</span>{' '}
            <span className="sr-only">{homeHero.heading}</span>
          </h1>
          <p className="mt-6 fluid-lead text-navy-700 max-w-prose">
            {homeHero.lead}
          </p>

          <LeadHeroCtas trackLocation="hero" />

          <a
            href="https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html"
            aria-label="Regulated by the Bar Standards Board — view the Barristers' Register"
            className="home-hero-regulated"
          >
            <svg aria-hidden="true" focusable="false">
              <use href="#i-check" />
            </svg>
            Regulated by the Bar Standards Board
          </a>
        </div>
      </div>

      <LeadHeroMediaPanel fetchPriority="high" />
    </section>
  )
}