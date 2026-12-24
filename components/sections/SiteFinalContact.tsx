import '../../app/home-page.css'
import { HomeCallback } from '@/components/home/HomeCallback'
import { contact } from '@/lib/contact'
import { homeHelpForm } from '@/lib/home-help-form'
import { homePage } from '@/lib/home-page'

const cal = {
  'data-cal-link': 'astonslaw/callback',
  'data-cal-namespace': 'callback',
  'data-cal-config': '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}',
}

function Icon({ id }: { id: string }) {
  return (
    <svg className="hp-icon" aria-hidden="true" focusable="false">
      <use href={`#${id}`} />
    </svg>
  )
}

/**
 * Sitewide "Speak to someone today" (phase 3, Mahfuz 2026-12-24): the homepage call-back
 * section replaces the dark FinalStrip. Same copy (lib/home-page.ts `final`, the strip's
 * own heading and line), same Call / WhatsApp / Book buttons, same two-step form.
 * `trackLocation` keeps each page's old `{page}_final_strip` value.
 */
export function SiteFinalContact({ trackLocation }: { trackLocation: string }) {
  const { final } = homePage
  const headingId = `${trackLocation}-heading`
  return (
    <div className="hp">
      <section
        className="hp-section hp-wrap hp-split hp-final site-final"
        aria-labelledby={headingId}
        data-track-loc={trackLocation}
      >
        <div className="hp-stack">
          <h2 id={headingId} className="hp-h2">
            {final.heading}
          </h2>
          <p>{final.text}</p>
          <a
            href={contact.phoneTel}
            data-track="call_click"
            data-track-location={trackLocation}
            className="btn btn-lg btn-primary hp-contact"
          >
            <Icon id="i-phone" />
            {homeHelpForm.urgent.call}
          </a>
          <a
            href={contact.whatsappHref}
            data-track="whatsapp_click"
            data-track-location={trackLocation}
            className="btn btn-lg btn-secondary hp-contact"
          >
            <Icon id="i-whatsapp" />
            {final.whatsapp}
          </a>
          <a
            href={contact.calUrl}
            {...cal}
            data-track="book_click"
            data-track-location={trackLocation}
            className="btn btn-lg btn-secondary hp-contact"
          >
            <Icon id="i-calendar-plus" />
            {final.book}
          </a>
        </div>
        <div className="hp-form-card">
          <HomeCallback placement={`${trackLocation}_callback`} />
        </div>
      </section>
    </div>
  )
}
