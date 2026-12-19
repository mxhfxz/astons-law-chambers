'use client'

import { contact } from '@/lib/contact'

export function HomeExpertFormSection() {
  return (
    <section
      className="bg-offwhite border-y border-grey-300"
      aria-labelledby="bookingHeading"
    >
      <div className="max-w-wide mx-auto px-6 py-8 md:py-20">
        <h2
          id="bookingHeading"
          className="text-3xl md:text-4xl font-semibold tracking-tight2 text-navy-950"
        >
          Speak to an Expert
        </h2>

        <div className="home-expert-form__grid mt-8 md:mt-10 grid grid-cols-1 gap-10 lg:gap-16 items-start">
          <div className="pa-aside">
            <p className="text-base text-navy-700 max-w-prose">
              Speaking to a professional can clear a lot of misinformation and
              stress. Ghulam Humayun and Astons Law Chambers
              offer free 24/7 police station representation and initial
              consultation. For immediate support, call{' '}
              <a
                href="tel:+447922247999"
                data-track="call_click"
                data-track-location="booking_intro"
                className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
              >
                07922 247 999
              </a>
              .
            </p>

            <div className="mt-6 rounded bg-emergency-500 text-white p-6">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-white/80">
                Police station support
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Police custody or an imminent hearing - call instead of waiting
                for a reply.
              </p>
              <a
                href="tel:+447922247999"
                data-track="call_click"
                data-track-location="booking_urgency"
                className="btn btn-md btn-inverse-emergency w-full mt-3"
              >
                Call now
              </a>
            </div>

            <ul className="mt-8 space-y-3 text-base text-navy-950">
              <li className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 mt-1.5 shrink-0 text-navy-950"
                  aria-hidden="true"
                >
                  <use href="#i-check" />
                </svg>
                Direct with the barrister.
              </li>
              <li className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 mt-1.5 shrink-0 text-navy-950"
                  aria-hidden="true"
                >
                  <use href="#i-check" />
                </svg>
                A written fee is set out before any work begins.
              </li>
            </ul>

            <p className="mt-8 text-sm text-grey-600">
              Prefer to message? Use{' '}
              <a
                href={contact.whatsappHref}
                data-track="whatsapp_click"
                data-track-location="booking_urgency"
                className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
              >
                WhatsApp
              </a>
              , or{' '}
              <a
                href="https://cal.com/astonslaw/callback?overlayCalendar=true"
                data-track="book_click"
                data-track-location="booking_inline_text"
                className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
              >
                Book a Free Consultation
              </a>
              .
            </p>
          </div>

          <div className="home-expert-form-col home-body-split__rail">
            <a
              href="https://cal.com/astonslaw/callback?overlayCalendar=true"
              data-cal-link="astonslaw/callback"
              data-cal-namespace="callback"
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              aria-label="Book a consultation with Astons Law Chambers"
              data-track="book_click"
              data-track-location="booking_rail"
              className="btn btn-md btn-primary w-full flex"
            >
              Book a Free Consultation
            </a>
            <p className="mt-3 text-xs text-grey-600">
              Booking does not imply instruction.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
