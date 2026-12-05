/** Draft articles — normal /insights URLs on Vercel preview only; never on production. */
export const CLIENT_REVIEW_INSIGHT_SLUGS = [
  'how-long-does-a-crown-court-trial-last',
  'how-long-can-police-hold-you-without-charge',
] as const

export const CLIENT_REVIEW_PREVIEW_STATUS = 'draft-preview-not-for-publishing'

export function isClientReviewInsightSlug(slug: string): boolean {
  return (CLIENT_REVIEW_INSIGHT_SLUGS as readonly string[]).includes(slug)
}

/** True only for Vercel branch/PR preview builds — not production. */
export function includeClientReviewInsightsInBuild(): boolean {
  return process.env.VERCEL_ENV === 'preview'
}