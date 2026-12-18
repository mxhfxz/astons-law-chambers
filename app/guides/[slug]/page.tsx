import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WithCharmBar } from '@/components/sections/WithCharmBar'
import { guides, getGuide } from '@/lib/guides'
import { renderGuide, guideJsonLd } from '@/lib/render-guide'

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

// Slugs outside generateStaticParams resolve to the 404 page.
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = getGuide((await params).slug)
  if (!guide) return {}
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug)
  if (!guide) notFound()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: guideJsonLd(guide) }}
      />
      <WithCharmBar
        html={renderGuide(guide)}
        path={`/guides/${guide.slug}`}
      />
    </>
  )
}
