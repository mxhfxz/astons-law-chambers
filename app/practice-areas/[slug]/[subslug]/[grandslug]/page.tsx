import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WithCharmBar } from '@/components/sections/WithCharmBar'
import {
  grandchildPracticeAreas,
  getGrandchildPracticeArea,
  getSubPracticeArea,
} from '@/lib/sub-practice-areas'
import { getPracticeArea } from '@/lib/practice-areas'
import {
  renderGrandchildPracticeAreaDetail,
  grandchildPracticeAreaJsonLd,
} from '@/lib/render-practice-area'

export function generateStaticParams() {
  return grandchildPracticeAreas.map((a) => ({
    slug: a.parentSlug,
    subslug: a.parentSubSlug,
    grandslug: a.slug,
  }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subslug: string; grandslug: string }>
}): Promise<Metadata> {
  const { slug, subslug, grandslug } = await params
  const area = getGrandchildPracticeArea(slug, subslug, grandslug)
  if (!area) return {}
  return {
    title: { absolute: area.metaTitle },
    description: area.metaDescription,
    alternates: {
      canonical: `/practice-areas/${area.parentSlug}/${area.parentSubSlug}/${area.slug}`,
    },
  }
}

export default async function GrandchildPracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string; subslug: string; grandslug: string }>
}) {
  const { slug, subslug, grandslug } = await params
  const area = getGrandchildPracticeArea(slug, subslug, grandslug)
  if (!area) notFound()

  const parent = getPracticeArea(area.parentSlug)
  const parentTitle = parent?.title ?? area.parentSlug
  const subParent = getSubPracticeArea(area.parentSlug, area.parentSubSlug)
  const subParentTitle = subParent?.title ?? area.parentSubSlug

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: grandchildPracticeAreaJsonLd(area, parentTitle, subParentTitle),
        }}
      />
      <WithCharmBar
        html={renderGrandchildPracticeAreaDetail(area, parentTitle)}
        path={`/practice-areas/${area.parentSlug}/${area.parentSubSlug}/${area.slug}`}
      />
    </>
  )
}
