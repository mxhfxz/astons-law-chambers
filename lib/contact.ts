// Confirmed values from memory/verified_facts.md.
// whatsappPrefill set 2026-05-17 per client direction — a short opener the
// sender completes themselves. calUrl confirmed 2026-05-14.
//
// Note: whatsappPrefill is stored as raw text. Any consumer building a
// wa.me link MUST URL-encode it, e.g.:
//   `${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappPrefill)}`

const WHATSAPP_BASE = 'https://wa.me/447922247999'
const WHATSAPP_PREFILL =
  'Please enter your name, and a brief explanation of your situation'

export const contact = {
  phone: '07922 247 999',
  phoneTel: 'tel:+447922247999',
  whatsapp: WHATSAPP_BASE,
  whatsappPrefill: WHATSAPP_PREFILL,
  whatsappHref: `${WHATSAPP_BASE}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`,
  calUrl: 'https://cal.com/astonslaw/callback?overlayCalendar=true',
  // Only general email (memory/verified_facts.md). Icon-only links in header + home hero, 2026-12-24.
  email: 'info@astonslaw.com',
} as const
