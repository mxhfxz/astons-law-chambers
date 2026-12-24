import { contact } from '@/lib/contact'
import { homeHelpForm } from '@/lib/home-help-form'

/**
 * Sub-page hero actions, homepage layout (sitewide phase 2, Mahfuz 2026-12-24):
 * Call button + email square (icon only). The BSB line moved to the grey HeroTrustBand below the hero
 * (Mahfuz, 2026-12-24: "Drop it" — it showed twice).
 * All strings already exist on the site: the Call label is the homepage hero's
 * (homeHelpForm.urgent.call), the BSB line is the homepage hero's, the email
 * aria-label is the header email square's. No new copy.
 */
export const leadHeroActions = {
  callLabel: homeHelpForm.urgent.call,
  callAriaLabel: 'Call Astons Law Chambers on 07922 247 999',
  emailAriaLabel: 'Email Astons Law Chambers',
  regulated: 'Regulated by the Bar Standards Board',
  bsbUrl:
    'https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html',
} as const

/** HTML fragment for static section heroes (content/sections/*.html via patchLeadHeroHtml). */
export function leadHeroActionsHtml(trackLocation: string): string {
  const a = leadHeroActions
  return `              <div class="hero-act">
                <div class="hero-act__ctas">
                  <a href="${contact.phoneTel}" aria-label="${a.callAriaLabel}" data-track="call_click" data-track-location="${trackLocation}" class="btn btn-lg btn-primary hero-act__call">${a.callLabel}</a>
                  <a href="mailto:${contact.email}" aria-label="${a.emailAriaLabel}" data-track="email_click" data-track-location="${trackLocation}" class="btn btn-lg btn-secondary btn-icon-square hero-act__email"><svg class="w-[18px] h-[18px] shrink-0" aria-hidden="true" focusable="false"><use href="#i-mail"/></svg></a>
                </div>
              </div>`
}

/**
 * Sub-page hero photo (Mahfuz, 2026-12-24: "the other pages have no hero image, they look broken").
 * Same Thames daylight photo and treatment as the homepage hero. Decorative: alt stays empty
 * until Mahfuz gives alt text, as on Home. Licence holder still to confirm.
 */
export const leadHeroPhoto = {
  src: '/images/home-thames-1800.webp',
  srcSet: '/images/home-thames-960.webp 960w, /images/home-thames-1800.webp 1800w',
  sizes: '(min-width: 1024px) 50vw, 100vw',
  width: 1800,
  height: 1200,
} as const

export function leadHeroPhotoHtml(): string {
  const p = leadHeroPhoto
  return `<div class="hero-photo"><img src="${p.src}" srcset="${p.srcSet}" sizes="${p.sizes}" width="${p.width}" height="${p.height}" alt="" fetchpriority="high" decoding="async" /></div>`
}

/**
 * Grey trust band under every sub-page hero (Mahfuz, 2026-12-24: "without the grey review bar,
 * all pages look like they're floating"). Gives the photo a floor, like Home's reviews band.
 * Existing strings only: BSB line (homepage hero), 24/7 line (top police banner),
 * "4.9 Google Reviews" (homepage About links, lib/home-page.ts aboutLinks).
 */
export const heroTrustBand = [
  { icon: 'check', label: leadHeroActions.regulated, href: leadHeroActions.bsbUrl, external: false },
  { icon: 'phone', label: 'Available 24/7 for police station support', href: contact.phoneTel, external: false },
  { icon: 'google', label: '4.9 Google Reviews', href: 'https://share.google/afMXn5mcTqsIlZAaA', external: true },
] as const
