import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InsightArticleView } from '@/components/insights/InsightArticleView'
import { insights, getInsight } from '@/lib/insights'
import { isCompactInsightSlug } from '@/lib/insight-client-review'

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const insight = getInsight((await params).slug)
  if (!insight) return {}
  return {
    title: { absolute: insight.metaTitle },
    description: insight.metaDescription,
    alternates: { canonical: `/insights/${insight.slug}` },
    openGraph: {
      type: 'article',
      title: insight.metaTitle,
      description: insight.metaDescription,
      ...(insight.heroImage ? { images: [{ url: insight.heroImage }] } : {}),
    },
  }
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const insight = getInsight((await params).slug)
  if (!insight) notFound()

  return (
    <InsightArticleView
      insight={insight}
      isPreviewCompact={isCompactInsightSlug(insight.slug)}
    />
  )
}
