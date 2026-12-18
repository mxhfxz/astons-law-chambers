import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WithCharmBar } from '@/components/sections/WithCharmBar'
import { practiceAreas, getPracticeArea } from '@/lib/practice-areas'
import { renderPracticeAreaDetail, practiceAreaJsonLd } from '@/lib/render-practice-area'

export function generateStaticParams() {
  return practiceAreas.map((a) => ({ slug: a.slug }))
}

// Slugs outside generateStaticParams resolve to the 404 page.
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const area = getPracticeArea((await params).slug)
  if (!area) return {}
  return {
    title: { absolute: area.metaTitle },
    description: area.metaDescription,
    alternates: { canonical: `/practice-areas/${area.slug}` },
  }
}

export default async function PracticeAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const area = getPracticeArea((await params).slug)
  if (!area) notFound()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: practiceAreaJsonLd(area) }}
      />
      <WithCharmBar
        html={renderPracticeAreaDetail(area)}
        path={`/practice-areas/${area.slug}`}
      />
    </>
  )
}
