import { contact } from '@/lib/contact'
import { leadHeroActions } from '@/lib/lead-hero-actions'

/**
 * Sub-page hero actions for TSX routes (insights hub + articles + updates).
 * Same markup as leadHeroActionsHtml() in lib/lead-hero-actions.ts.
 */
export function LeadHeroActions({ trackLocation }: { trackLocation: string }) {
  const a = leadHeroActions
  return (
    <div className="hero-act">
      <div className="hero-act__ctas">
        <a
          href={contact.phoneTel}
          aria-label={a.callAriaLabel}
          data-track="call_click"
          data-track-location={trackLocation}
          className="btn btn-lg btn-primary hero-act__call"
        >
          {a.callLabel}
        </a>
        <a
          href={`mailto:${contact.email}`}
          aria-label={a.emailAriaLabel}
          data-track="email_click"
          data-track-location={trackLocation}
          className="btn btn-lg btn-secondary btn-icon-square hero-act__email"
        >
          <svg className="w-[18px] h-[18px] shrink-0" aria-hidden="true" focusable="false">
            <use href="#i-mail" />
          </svg>
        </a>
      </div>
    </div>
  )
}
