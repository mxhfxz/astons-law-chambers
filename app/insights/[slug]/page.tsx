import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InsightArticleView } from '@/components/insights/InsightArticleView'
import { insights, getInsight } from '@/lib/insights'
import {
  includeClientReviewInsightsInBuild,
  isClientReviewInsightSlug,
} from '@/lib/insight-client-review'

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }))
}

export const dynamicParams = false

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const insight = getInsight(params.slug)
  if (!insight) return {}
  const clientDraft = isClientReviewInsightSlug(insight.slug)
  return {
    title: { absolute: insight.metaTitle },
    description: insight.metaDescription,
    alternates: { canonical: `/insights/${insight.slug}` },
    ...(clientDraft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: 'article',
      title: insight.metaTitle,
      description: insight.metaDescription,
      ...(insight.heroImage ? { images: [{ url: insight.heroImage }] } : {}),
    },
  }
}

export default async function InsightPage({ params }: { params: { slug: string } }) {
  const insight = getInsight(params.slug)
  if (!insight) notFound()

  const clientDraft = isClientReviewInsightSlug(insight.slug)

  return (
    <InsightArticleView
      insight={insight}
      isPreviewCompact={clientDraft}
      showClientReviewBanner={includeClientReviewInsightsInBuild() && clientDraft}
    />
  )
}