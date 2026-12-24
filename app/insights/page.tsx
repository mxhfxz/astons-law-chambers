import { SiteFinalContact } from '@/components/sections/SiteFinalContact'
import type { Metadata } from 'next'
import Link from 'next/link'
import { LeadHeroCharmStack } from '@/components/sections/LeadHeroCharmStack'
import { insights, formatInsightDate } from '@/lib/insights'
import { updates } from '@/lib/updates'
import { getCharmSlidesForPath } from '@/lib/home-charm'
import { insightsHubJsonLd } from '@/lib/render-insight'
import { LeadHeroActions } from '@/components/sections/LeadHeroActions'
import { LeadHeroPhoto } from '@/components/sections/LeadHeroPhoto'

export const metadata: Metadata = {
  title: { absolute: 'Criminal Law Insights & Articles | Astons Law Chambers' },
  description:
    'Expert commentary and insights on UK criminal law, court procedures, and defence strategies from London criminal defence lawyers.',
  alternates: { canonical: '/insights' },
}

const hubPosts = [
  ...updates.map((p) => ({ ...p, href: `/updates/${p.slug}` })),
  ...insights.map((p) => ({ ...p, href: `/insights/${p.slug}` })),
].sort((a, b) => (a.datePublished < b.datePublished ? 1 : a.datePublished > b.datePublished ? -1 : 0))

export default function InsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: insightsHubJsonLd() }}
      />
      <LeadHeroCharmStack slides={getCharmSlidesForPath('/insights')}>
        <section className="hero hero--image hero--lead hero--page">
          <div className="hero__panel hero__panel--content">
            <div className="hero__panel-inner">
              <h1 className="fluid-h1 font-semibold tracking-tight2 text-navy-950">
                Legal Insights
              </h1>
              <LeadHeroActions trackLocation="insights_hub_hero" />
            </div>
          </div>
          <LeadHeroPhoto />
        </section>
      </LeadHeroCharmStack>

      <article className="bg-white">
        {/* Article cards */}
        <div className="max-w-wide mx-auto px-6 py-8 md:py-20">
          {hubPosts.length === 0 ? (
            <p className="text-base text-navy-700 leading-relaxed max-w-prose">
              There are no articles yet. In the meantime, the{' '}
              <Link href="/guides" className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">
                guides
              </Link>{' '}
              cover arrest, police custody and police interviews.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hubPosts.map((post) => (
                <a
                  key={post.href}
                  href={post.href}
                  className="block bg-offwhite border border-grey-300 rounded p-6 md:p-8 h-full hover:bg-white transition-colors group"
                >
                  <p className="text-sm text-grey-600">
                    <time dateTime={post.datePublished}>{formatInsightDate(post.datePublished)}</time>
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight2 text-navy-950">{post.title}</h2>
                  <p className="mt-3 text-base text-navy-700 leading-relaxed">{post.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-base font-medium text-navy-950">
                    <span className="underline underline-offset-4 decoration-1 group-hover:decoration-2">Read the article</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                    >
                      →
                    </span>
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* FINAL CONTACT STRIP — matches every content page (guides/about/etc.) */}
      <SiteFinalContact trackLocation="insights_hub_final_strip" />
    </>
  )
}
