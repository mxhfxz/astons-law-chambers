import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WithCharmBar } from '@/components/sections/WithCharmBar'
import { subPracticeAreas, getSubPracticeArea } from '@/lib/sub-practice-areas'
import { getPracticeArea } from '@/lib/practice-areas'
import { renderSubPracticeAreaDetail, subPracticeAreaJsonLd } from '@/lib/render-practice-area'

export function generateStaticParams() {
  return subPracticeAreas.map((a) => ({ slug: a.parentSlug, subslug: a.slug }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subslug: string }>
}): Promise<Metadata> {
  const area = getSubPracticeArea((await params).slug, (await params).subslug)
  if (!area) return {}
  return {
    title: { absolute: area.metaTitle },
    description: area.metaDescription,
    alternates: { canonical: `/practice-areas/${area.parentSlug}/${area.slug}` },
  }
}

export default async function SubPracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string; subslug: string }>
}) {
  const area = getSubPracticeArea((await params).slug, (await params).subslug)
  if (!area) notFound()

  const parent = getPracticeArea(area.parentSlug)
  const parentTitle = parent?.title ?? area.parentSlug

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: subPracticeAreaJsonLd(area, parentTitle),
        }}
      />
      <WithCharmBar
        html={renderSubPracticeAreaDetail(area, parentTitle)}
        path={`/practice-areas/${area.parentSlug}/${area.slug}`}
      />
    </>
  )
}
