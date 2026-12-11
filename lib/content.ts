// Server-side reader for the ported prototype HTML fragments.
// Fragments live in /content and are injected verbatim (the markup is the
// approved design — see SESSION-HANDOFF 2026-05-17). Runs at build time for
// the statically generated routes.
import fs from 'fs'
import path from 'path'
import { contact } from '@/lib/contact'
import { patchLeadHeroHtml } from '@/lib/lead-hero-chrome'

function normalizeWhatsappLinks(html: string): string {
  return html.replace(
    /https:\/\/wa\.me\/447922247999(?:\?text=[^"'\s<>]*)?/g,
    () => contact.whatsappHref,
  )
}

function read(rel: string): string {
  return normalizeWhatsappLinks(
    fs.readFileSync(path.join(process.cwd(), 'content', rel), 'utf-8'),
  )
}

export function readChrome(name: string): string {
  return read(`chrome/${name}.html`)
}

export function readSection(name: string): string {
  const html = read(`sections/${name}.html`)
  // Inject the shared hero trust row (BSB logo + Google reviews badge) wherever
  // a hero declares the placeholder. One source of truth: content/chrome/
  // hero-trust.html. Function replacer avoids `$`-pattern interpretation in the
  // injected markup. No placeholder → no-op (utility/legal pages).
  const withTrust = html.replace('<!-- data-bind="hero-trust" -->', () =>
    readChrome('hero-trust'),
  )
  return patchLeadHeroHtml(withTrust)
}
