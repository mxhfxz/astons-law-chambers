import { LeadHeroCharmStack } from '@/components/sections/LeadHeroCharmStack'
import { SiteFinalContact } from '@/components/sections/SiteFinalContact'
import { splitFinalStrip } from '@/lib/final-strip'
import { getCharmSlidesForPath } from '@/lib/home-charm'

const CHARM_MARKER = '<!-- data-bind="charm-bar" -->'

/** Strip legacy under-nav hero urgency strip — sticky #policeBanner replaced it (2026-12-09). */
function stripHeroUrgencyBanner(html: string): string {
  return html.replace(
    /<a\b[^>]*\bhero-urgency-banner\b[^>]*>[\s\S]*?<\/a>/gi,
    '',
  )
}

/** Static HTML with each dark FinalStrip swapped for SiteFinalContact (phase 3, 2026-12-24). */
export function HtmlWithFinal({ html }: { html: string }) {
  return (
    <>
      {splitFinalStrip(html).map((seg, i) =>
        seg.kind === 'final' ? (
          <SiteFinalContact key={i} trackLocation={seg.trackLocation} />
        ) : (
          <div key={i} dangerouslySetInnerHTML={{ __html: seg.html }} />
        ),
      )}
    </>
  )
}

/**
 * Split HTML on the charm-bar marker and mount HomeCharmBar between halves.
 * If the marker is absent, renders the HTML as-is (after stripping legacy urgency strip).
 */
export function WithCharmBar({
  html,
  path,
}: {
  html: string
  path: string
}) {
  const cleaned = stripHeroUrgencyBanner(html)
  const idx = cleaned.indexOf(CHARM_MARKER)
  if (idx === -1) {
    return <HtmlWithFinal html={cleaned} />
  }

  const before = cleaned.slice(0, idx)
  const after = cleaned.slice(idx + CHARM_MARKER.length)

  return (
    <>
      <LeadHeroCharmStack slides={getCharmSlidesForPath(path)}>
        {/* 2026-12-05: named HTML mount — flex-fills .hero-lead-fold__hero so
            .hero--lead can grow. Anonymous wrapper = pale band. Do not drop. */}
        <div
          className="hero-lead-fold__html"
          dangerouslySetInnerHTML={{ __html: before }}
        />
      </LeadHeroCharmStack>
      {after.trim() ? <HtmlWithFinal html={after} /> : null}
    </>
  )
}
