/**
 * Finds the dark FinalStrip in static section HTML so the page can render the
 * sitewide "Speak to someone today" section (SiteFinalContact) in its place
 * (phase 3, Mahfuz 2026-12-24). Strip markup: `.project/ui-model/FinalStrip.md`.
 */
const STRIP_OPEN =
  /<div class="relative overflow-hidden bg-navy-950 text-white" data-track-loc="([^"]+)">/

export type HtmlSegment = { kind: 'html'; html: string } | { kind: 'final'; trackLocation: string }

/** Index just past the `</div>` that closes the `<div` opening at `start`. -1 if unbalanced. */
function closingDivEnd(html: string, start: number): number {
  const tag = /<\/?div\b[^>]*>/g
  tag.lastIndex = start
  let depth = 0
  for (let m = tag.exec(html); m; m = tag.exec(html)) {
    depth += m[0].startsWith('</') ? -1 : 1
    if (depth === 0) return m.index + m[0].length
  }
  return -1
}

/** Split HTML around every FinalStrip. No strip → one html segment, unchanged. */
export function splitFinalStrip(html: string): HtmlSegment[] {
  const out: HtmlSegment[] = []
  let rest = html
  for (let m = rest.match(STRIP_OPEN); m && m.index !== undefined; m = rest.match(STRIP_OPEN)) {
    const end = closingDivEnd(rest, m.index)
    if (end === -1) break
    if (m.index > 0) out.push({ kind: 'html', html: rest.slice(0, m.index) })
    out.push({ kind: 'final', trackLocation: m[1] })
    rest = rest.slice(end)
  }
  if (rest.trim()) out.push({ kind: 'html', html: rest })
  return out
}
