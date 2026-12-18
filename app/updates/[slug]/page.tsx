import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InsightArticleView } from '@/components/insights/InsightArticleView'
import { updates, getUpdate } from '@/lib/updates'

export function generateStaticParams() {
  return updates.map((u) => ({ slug: u.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const update = getUpdate((await params).slug)
  if (!update) return {}
  const ogImg = update.ogImage ?? update.heroImage
  const twitterImg = update.twitterImage ?? ogImg
  return {
    title: { absolute: update.metaTitle },
    description: update.metaDescription,
    alternates: { canonical: `/updates/${update.slug}` },
    openGraph: {
      type: 'article',
      title: update.metaTitle,
      description: update.metaDescription,
      ...(ogImg ? { images: [{ url: ogImg, width: 1024, height: 537 }] } : {}),
    },
    ...(twitterImg
      ? { twitter: { card: 'summary_large_image', images: [twitterImg] } }
      : {}),
  }
}

export default async function UpdatePage({ params }: { params: Promise<{ slug: string }> }) {
  const update = getUpdate((await params).slug)
  if (!update) notFound()

  return (
    <InsightArticleView
      insight={update}
      isPreviewCompact={false}
      basePath="/updates"
      authorIsOrganization
      heroBgImage="/images/hero-update-courtroom.png"
      schemaOpts={{ articleId: true, image: '/images/hero-update-courtroom.png' }}
      accurateTo="December 2026"
    />
  )
}
