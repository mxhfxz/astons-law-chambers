import type { ReactNode } from 'react'
import Link from 'next/link'
import { LeadHeroCharmStack } from '@/components/sections/LeadHeroCharmStack'
import { HomeLeadForm } from '@/components/sections/HomeLeadForm'
import type { Insight } from '@/lib/insights'
import { formatInsightDate } from '@/lib/insights'
import { getCharmSlidesForPath } from '@/lib/home-charm'
import { renderInsightBody, insightJsonLd, imageDimensions } from '@/lib/render-insight'
import { LeadHeroCtas } from '@/components/sections/LeadHeroCtas'
import { LeadHeroMediaPanel } from '@/components/sections/LeadHeroMediaPanel'
import { contact } from '@/lib/contact'

type PreviewSegment = { html: string } | { card: 'cta' | 'custody' | 'help' }

function previewSegments(html: string): PreviewSegment[] {
  const end = html.indexOf('</blockquote>')
  if (end < 0) return [{ html }]
  const cut = end + '</blockquote>'.length
  const segs: PreviewSegment[] = [{ html: html.slice(0, cut) }, { card: 'cta' }]
  html
    .slice(cut)
    .split(/<p>\{\{preview-card:(custody|help)\}\}<\/p>/)
    .forEach((part, i) => {
      if (i % 2 === 1) segs.push({ card: part as 'custody' | 'help' })
      else if (part.trim()) segs.push({ html: part })
    })
  return segs
}

const PREVIEW_LINK = 'text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2'
const PREVIEW_CAL_ATTRS = {
  href: 'https://cal.com/astonslaw/callback?overlayCalendar=true',
  'data-cal-link': 'astonslaw/callback',
  'data-cal-namespace': 'callback',
  'data-cal-config': '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}',
  'aria-label': 'Book a consultation with Astons Law Chambers',
}

function PreviewContactCard({ location }: { location: string }) {
  return (
    <div className="bg-offwhite border border-grey-300 rounded p-6">
      <p className="text-lg font-semibold tracking-tightish text-navy-950">Speak to a legal professional for your case, or advice</p>
      <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location={location} className="btn btn-md btn-primary w-full mt-4 md:hidden">
        Call 07922 247 999
      </a>
      <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location={location} className="aside-phone-desktop btn btn-md btn-secondary w-full mt-4">
        07922 247 999
      </a>
      <a href={contact.whatsapp} aria-label="Message Astons Law Chambers on WhatsApp" data-track="whatsapp_click" data-track-location={location} className="btn btn-md btn-secondary w-full mt-2">
        WhatsApp
      </a>
      <a {...PREVIEW_CAL_ATTRS} data-track="book_click" data-track-location={location} className="btn btn-md btn-secondary w-full mt-2">
        Book a consultation
      </a>
    </div>
  )
}

function PreviewNoteCard({ title, lead, children }: { title?: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <div className="preview-body-block">
      <div className="bg-offwhite border border-grey-300 rounded p-6">
        {title && <h3 className="text-xl font-semibold tracking-tight2 text-navy-950">{title}</h3>}
        {lead && <p className={`${title ? 'mt-3 ' : ''}text-base text-navy-700 leading-relaxed`}>{lead}</p>}
        <p className={`${lead ? 'mt-3 ' : ''}text-base text-navy-700 leading-relaxed`}>{children}</p>
      </div>
    </div>
  )
}

function PreviewLeadForm() {
  return (
    <div className="preview-body-block">
      <div className="preview-lead-form bg-offwhite border border-grey-300 rounded p-6">
        <HomeLeadForm />
      </div>
    </div>
  )
}

export async function InsightArticleView({
  insight,
  isPreviewCompact,
  basePath = '/insights',
  authorIsOrganization,
  heroBgImage,
  schemaOpts,
  accurateTo = 'November 2026',
}: {
  insight: Insight
  isPreviewCompact: boolean
  basePath?: string
  authorIsOrganization?: boolean
  heroBgImage?: string
  schemaOpts?: { articleId?: boolean; image?: string }
  accurateTo?: string
}) {
  const bodyHtml = await renderInsightBody(insight.body)
  const heroDims = insight.heroImage ? imageDimensions(insight.heroImage) : null
  const segments: PreviewSegment[] = isPreviewCompact ? previewSegments(bodyHtml) : [{ html: bodyHtml }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: insightJsonLd(insight, authorIsOrganization ?? isPreviewCompact, basePath, schemaOpts) }}
      />
      <LeadHeroCharmStack slides={getCharmSlidesForPath(`${basePath}/${insight.slug}`)}>
        <section className={`hero hero--image hero--lead hero--page${isPreviewCompact ? ' hero--compact-preview' : ''}${heroBgImage ? ' hero--bg-image' : ''}`}>
          <div className="hero__panel hero__panel--content">
            {heroBgImage && (
              <img
                src={heroBgImage}
                alt=""
                aria-hidden="true"
                className="hero__bg-img"
                decoding="async"
                fetchPriority="high"
              />
            )}
            <div className="hero__panel-inner">
              <h1 className="fluid-h1 font-semibold tracking-tight2 text-navy-950">
                {insight.title}
              </h1>
              <p className="mt-6 fluid-lead text-navy-700 max-w-prose">
                {insight.description}
              </p>
              <LeadHeroCtas trackLocation="insight_hero" />
            </div>
          </div>
          <LeadHeroMediaPanel fetchPriority="high" />
        </section>
      </LeadHeroCharmStack>

      <article className="bg-white">
        <div className="max-w-wide mx-auto px-6 py-8 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            <div className="lg:col-span-2">
              {insight.heroImage && (
                <img
                  src={insight.heroImage}
                  alt={insight.heroAlt}
                  width={heroDims?.width}
                  height={heroDims?.height}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto rounded mb-10"
                />
              )}

              {segments.map((seg, i) =>
                'html' in seg ? (
                  <div
                    key={i}
                    className={i === 0 ? 'insight-body' : 'insight-body insight-body--cont'}
                    dangerouslySetInnerHTML={{ __html: seg.html }}
                  />
                ) : seg.card === 'cta' ? (
                  insight.asideCta ? (
                    <div key={i} className="preview-inline-cta" data-track-loc="insight_inline_cta">
                      <PreviewContactCard location="insight_inline_cta" />
                    </div>
                  ) : null
                ) : seg.card === 'custody' ? (
                  <PreviewNoteCard key={i}>
                    Prefer to speak about this with a legal professional? Call{' '}
                    <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location="insight_custody_card" className={PREVIEW_LINK}>07922 247 999</a>{' '}
                    or{' '}
                    <a {...PREVIEW_CAL_ATTRS} data-track="book_click" data-track-location="insight_custody_card" className={PREVIEW_LINK}>book a consultation</a>
                  </PreviewNoteCard>
                ) : (
                  <div key={i}>
                    <PreviewNoteCard title="Speak to someone" lead="If you or a loved one is facing a criminal offence it is advised that you speak to a legal professional.">
                      Call us on{' '}
                      <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location="insight_help_card" className={PREVIEW_LINK}>07922 247 999</a>
                      , or{' '}
                      <a {...PREVIEW_CAL_ATTRS} data-track="book_click" data-track-location="insight_help_card" className={PREVIEW_LINK}>book a consultation</a>
                      . Astons Law Chambers may also be contacted via{' '}
                      <a href={contact.whatsapp} data-track="whatsapp_click" data-track-location="insight_help_card" className={PREVIEW_LINK}>Whatsapp</a>{' '}
                      or use the form below.
                    </PreviewNoteCard>
                    <PreviewLeadForm />
                  </div>
                ),
              )}

              {insight.faqs && insight.faqs.length > 0 && (
                <section className="mt-12">
                  <h2 className="text-3xl md:text-4xl font-semibold tracking-tight2">Common questions</h2>
                  <dl className="mt-6 space-y-4">
                    {insight.faqs.map((f) => (
                      <div key={f.question} className="border-t border-grey-300 pt-4">
                        <dt className="font-semibold tracking-tightish">{f.question}</dt>
                        <dd className="mt-2 text-navy-700 leading-relaxed">{f.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <p className="mt-12 text-sm text-grey-600 leading-relaxed border-t border-grey-300 pt-6">
                Written and published{' '}
                <time dateTime={insight.datePublished}>{formatInsightDate(insight.datePublished)}</time>
                . Information is accurate to {accurateTo}. None of this is legal advice; it is for
                information purposes only. Speak to a legal professional.
              </p>
            </div>

            <div className="space-y-6 pa-aside self-start" data-track-loc="insight_aside">
              {isPreviewCompact && insight.asideCta ? (
                <PreviewContactCard location="insight_aside" />
              ) : insight.asideCta ? (
                <div className={insight.asideCta.emphasis ? 'bg-emergency-500 text-white rounded p-6' : 'bg-offwhite border border-grey-300 rounded p-6'}>
                  {insight.asideCta.eyebrow && (
                    <p className={`text-xs font-semibold tracking-[0.12em] uppercase${insight.asideCta.emphasis ? '' : ' text-grey-600'}`}>
                      {insight.asideCta.eyebrow}
                    </p>
                  )}
                  <p className={`${insight.asideCta.eyebrow ? 'mt-2 ' : ''}text-lg font-semibold tracking-tightish${insight.asideCta.emphasis ? '' : ' text-navy-950'}`}>
                    {insight.asideCta.headline}
                  </p>
                  <a
                    href="tel:+447922247999"
                    aria-label="Call Astons Law Chambers"
                    data-track="call_click"
                    data-track-location="insight_aside"
                    className={`btn btn-md w-full mt-4 ${insight.asideCta.emphasis ? 'btn-inverse-emergency' : 'btn-primary'}`}
                  >
                    {insight.asideCta.emphasis ? 'Call now' : 'Call 07922 247 999'}
                  </a>
                </div>
              ) : (
                <div className="bg-offwhite border border-grey-300 rounded p-6">
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-grey-600">Speak to a barrister</p>
                  <p className="mt-2 text-lg font-semibold tracking-tightish text-navy-950">
                    Contact Astons Law for support with your case
                  </p>
                  <a
                    href="tel:+447922247999"
                    aria-label="Call Astons Law Chambers"
                    data-track="call_click"
                    data-track-location="insight_aside"
                    className="btn btn-md btn-primary w-full mt-4"
                  >
                    Call 07922 247 999
                  </a>
                </div>
              )}
              <div className="bg-offwhite border border-grey-300 rounded p-6">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-grey-600">Related</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {(insight.related ?? [
                    { href: '/guides', label: 'Guides' },
                    { href: '/practice-areas/criminal-defence', label: 'Criminal defence' },
                  ]).map((r) => (
                    <li key={r.href}>
                      <a href={r.href} className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">{r.label} →</a>
                    </li>
                  ))}
                  <li>
                    <Link href="/insights" className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">All articles →</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="relative overflow-hidden bg-navy-950 text-white" data-track-loc="insight_final_strip">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="final-strip-mark">
          <path d="M16 1H32V17C23.1634 17 16 9.83656 16 1Z" />
          <path d="M31.9984 17C31.9993 17 32 17.0007 32 17.0016L32 33L16.0016 33C16.0007 33 16 32.9993 16 32.9984C16 24.1627 23.1627 17 31.9984 17Z" />
          <path d="M16 33L9.53674e-07 33L2.35244e-06 17C8.83656 17 16 24.1634 16 33Z" />
          <path d="M0 17L-6.99382e-07 1L16 1C16 9.83656 8.83656 17 0 17Z" />
        </svg>
        <div className="relative max-w-wide mx-auto px-6 py-16 md:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight2">Speak to someone today</h2>
            <p className="mt-4 text-navy-100 leading-relaxed max-w-prose mx-auto">
              Available 24/7 for police station representation. Call or WhatsApp any time.
            </p>
            <div className="mt-8 flex flex-col gap-3 w-full max-w-[300px] mx-auto">
              <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location="insight_final_strip" className="btn btn-xl btn-inverse w-full flex">
                Call now
              </a>
              <a href={contact.whatsappHref} data-track="whatsapp_click" data-track-location="insight_final_strip" className="btn btn-lg btn-on-dark w-full flex">
                Message on WhatsApp
              </a>
              <a href="https://cal.com/astonslaw/callback?overlayCalendar=true" data-cal-link="astonslaw/callback" data-cal-namespace="callback" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}' data-track="book_click" data-track-location="insight_final_strip" className="btn btn-lg btn-on-dark w-full flex">
                Book a call
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}