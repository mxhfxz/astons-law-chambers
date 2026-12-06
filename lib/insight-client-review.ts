/** Articles that use the compact article presentation (inline cards, compact hero). */
export const COMPACT_INSIGHT_SLUGS = [
  'how-long-does-a-crown-court-trial-last',
  'how-long-can-police-hold-you-without-charge',
] as const

export function isCompactInsightSlug(slug: string): boolean {
  return (COMPACT_INSIGHT_SLUGS as readonly string[]).includes(slug)
}
