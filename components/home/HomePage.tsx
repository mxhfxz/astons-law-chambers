import { HomeCallback } from '@/components/home/HomeCallback'
import { HomeReviews } from '@/components/home/HomeReviews'
import { contact } from '@/lib/contact'
import { homeHelpForm } from '@/lib/home-help-form'
import { homeHero } from '@/lib/home-hero'
import { homePage } from '@/lib/home-page'

const GOOGLE_URL = 'https://share.google/afMXn5mcTqsIlZAaA'
const BSB_URL =
  'https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html'
const cal = {
  'data-cal-link': 'astonslaw/callback',
  'data-cal-namespace': 'callback',
  'data-cal-config': '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}',
}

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

function Icon({ id }: { id: string }) {
  return (
    <svg className="hp-icon" aria-hidden="true" focusable="false">
      <use href={`#${id}`} />
    </svg>
  )
}

export function HomePage() {
  const { reviews, steps, consultation, offences, final, aboutLinks } = homePage

  return (
    <div className="hp">
      <section className="hp-hero" data-home-hero>
        <div className="hp-hero__court">
          {/* Thames in daylight (Mahfuz, 2026-12-24): the Old Bailey dropped conversion in his earlier test.
              Decorative, so alt is empty until Mahfuz gives alt text. Licence holder to confirm. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home-thames-1800.webp"
            srcSet="/images/home-thames-960.webp 960w, /images/home-thames-1800.webp 1800w"
            sizes="(min-width: 1024px) 50vw, 100vw"
            width={1800}
            height={1200}
            alt=""
            fetchPriority="high"
          />
        </div>
        <div className="hp-wrap hp-hero__inner">
          <div className="hp-hero__copy">
            <h1 className="hp-h1">
              {homePage.heroHeading} <span>{homeHero.heading}</span>
            </h1>
            <p className="hp-hero__lead">{homePage.heroLead}</p>
            <div className="hp-hero__act">
              <div className="hp-hero__ctas">
                <a
                  href={contact.phoneTel}
                  data-track="call_click"
                  data-track-location="hero"
                  className="btn btn-lg btn-primary hp-hero__call"
                >
                  {homeHelpForm.urgent.call}
                </a>
                {/* Desktop only: email square, icon only (Mahfuz, 2026-12-24) */}
                <a
                  href={`mailto:${contact.email}`}
                  data-track="email_click"
                  data-track-location="hero"
                  aria-label="Email Astons Law Chambers"
                  className="btn btn-lg btn-secondary btn-icon-square hp-hero__email"
                >
                  <Icon id="i-mail" />
                </a>
              </div>
              <ul className="hp-hero__trust">
                <li>
                  <a href={BSB_URL}>
                    Regulated by the Bar Standards Board
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Light grey band: gives the hero photo's bottom edge a ground to sit on (Mahfuz, 2026-12-24) */}
      <section className="hp-section hp-band" aria-label="Google Reviews">
        <div className="hp-wrap">
        <HomeReviews
          reviews={reviews}
          mark={<GoogleIcon />}
          link={
            <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="hp-link">
              4.9 Google Reviews
            </a>
          }
        />
        </div>
      </section>

      <section className="hp-section hp-wrap hp-wide" aria-labelledby="offencesHeading">
        <div className="hp-headline">
          <h2 id="offencesHeading" className="hp-h2">
            {offences.heading}
          </h2>
          <a href={offences.all.href} className="hp-link">
            {offences.all.label}
          </a>
        </div>
        <div className="hp-tiles">
          {offences.groups.map((group) => (
            <div key={group.title} className="hp-tile">
              <h3 className="hp-h3 hp-tile__title">
                {group.href ? (
                  <a href={group.href}>
                    {group.title}
                    <Icon id="i-arrow-right" />
                  </a>
                ) : (
                  group.title
                )}
              </h3>
              <ul className="hp-chips">
                {group.charges.map((charge) => (
                  <li key={charge.href}>
                    <a href={charge.href}>{charge.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="hp-more">
          {offences.other.map((item) => (
            <li key={item.href}>
              <a href={item.href}>
                {item.label}
                <Icon id="i-arrow-right" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="hp-section hp-wrap hp-about" aria-label="Who We Are">
        <p className="hp-statement">
          Astons Law Chambers is the barrister&apos;s practice of{' '}
          <a href="/about" className="hp-link">
            Ghulam Humayun
          </a>
          , a defence professional with 20 years of experience handling criminal cases
          including violent offences, drug charges, fraud and more.
        </p>
        <p className="hp-about__note">{homePage.aboutLitigation}</p>
        <ul className="hp-about__links">
          {aboutLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {item.label}
                <Icon id="i-arrow-right" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="hp-banner" aria-labelledby="consultationHeading">
        <div className="hp-wrap hp-banner__inner">
          <div className="hp-stack">
            <h2 id="consultationHeading" className="hp-h2">
              {consultation.heading}
            </h2>
            <p className="hp-lead">{consultation.text}</p>
            <p>{homePage.legalAidRoute}</p>
          </div>
        </div>
      </section>

      <section className="hp-section hp-wrap hp-how" aria-labelledby="stepsHeading">
        <h2 id="stepsHeading" className="hp-h2">
          {steps.heading}
        </h2>
        <ol className="hp-steps">
          {steps.items.map((step) => (
            <li key={step.title}>
              <h3 className="hp-h3">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="hp-panels">
          <div className="hp-panel hp-panel--urgent hp-stack">
            <h3 className="hp-h3">{steps.custody.heading}</h3>
            <p>{steps.custody.text}</p>
            <a
              href={steps.custody.link.href}
              data-track="guide_click"
              data-track-location="home_custody"
              className="hp-link"
            >
              {steps.custody.link.label}
            </a>
          </div>
          <div className="hp-panel hp-stack">
            <h3 className="hp-h3">{steps.bringHeading}</h3>
            <ul className="hp-checks">
              {steps.bring.map((item) => (
                <li key={item}>
                  <Icon id="i-check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="hp-note">
          Direct Access is the scheme operated by the Bar Standards Board that allows members of the
          public to instruct a barrister without going through a solicitor.{' '}
          <a href="/direct-access" className="hp-link">
            What is Direct Access
          </a>
        </p>
      </section>


      <section className="hp-section hp-wrap hp-split hp-final" id="call-back" aria-labelledby="finalHeading">
          <div className="hp-stack">
            <h2 id="finalHeading" className="hp-h2">
              {final.heading}
            </h2>
            <p>{final.text}</p>
            <a
              href={contact.phoneTel}
              data-track="call_click"
              data-track-location="home_final_strip"
              className="btn btn-lg btn-primary hp-contact"
            >
              <Icon id="i-phone" />
              {homeHelpForm.urgent.call}
            </a>
            <a
              href={contact.whatsappHref}
              data-track="whatsapp_click"
              data-track-location="home_final_strip"
              className="btn btn-lg btn-secondary hp-contact"
            >
              <Icon id="i-whatsapp" />
              {final.whatsapp}
            </a>
            <a
              href={contact.calUrl}
              {...cal}
              data-track="book_click"
              data-track-location="home_final_strip"
              className="btn btn-lg btn-secondary hp-contact"
            >
              <Icon id="i-calendar-plus" />
              {final.book}
            </a>
          </div>
          <div className="hp-form-card">
            <HomeCallback />
          </div>
      </section>
    </div>
  )
}
