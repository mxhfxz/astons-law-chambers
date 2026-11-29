import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomeCharmBar } from '@/components/sections/HomeCharmBar'
import { HeroUrgencyBanner } from '@/components/sections/HeroUrgencyBanner'
import { insights, getInsight, formatInsightDate } from '@/lib/insights'
import { getCharmSlidesForPath } from '@/lib/home-charm'
import { renderInsightBody, insightJsonLd, imageDimensions } from '@/lib/render-insight'

// TEMPORARY PREVIEW (branch preview/article-page-evidence) — remove before any merge.
// Slugs that opt in to the compact hero + mobile sticky bar overrides in
// app/preview-styles.css and are kept out of search while in draft preview.
const PREVIEW_COMPACT_SLUGS = [
  'how-long-does-a-crown-court-trial-last',
  'how-long-can-police-hold-you-without-charge',
]

// TEMPORARY PREVIEW helpers. Compose only documented recipes: Card.chrome, ContactAside
// (Aside.md), Card.body text, and the home.html cal-facade shell. Not new components.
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

function PreviewContactCard({ eyebrow, text, location }: { eyebrow?: string | null; text: string; location: string }) {
  return (
    <div className="bg-offwhite border border-grey-300 rounded p-6">
      {eyebrow && <p className="text-xs font-semibold tracking-[0.12em] uppercase text-grey-600">{eyebrow}</p>}
      <p className={`${eyebrow ? 'mt-2 ' : ''}text-sm text-navy-700 leading-relaxed`}>{text}</p>
      <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location={location} className="btn btn-md btn-primary w-full mt-4 md:hidden">
        Call 07922 247 999
      </a>
      <p className="aside-phone-desktop mt-4 text-lg font-semibold tracking-tightish text-navy-950">07922 247 999</p>
      <a href="https://wa.me/447922247999" aria-label="Message Astons Law Chambers on WhatsApp" data-track="whatsapp_click" data-track-location={location} className="btn btn-md btn-secondary w-full mt-2">
        WhatsApp
      </a>
      <a {...PREVIEW_CAL_ATTRS} data-track="book_click" data-track-location={location} className="btn btn-md btn-secondary w-full mt-2">
        Book a consultation
      </a>
    </div>
  )
}

function PreviewNoteCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="preview-body-block">
      <div className="bg-offwhite border border-grey-300 rounded p-6">
        <p className="text-base text-navy-700 leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

function PreviewBookingFacade() {
  return (
    <div className="preview-body-block">
      <div className="rounded-md bg-white ring-1 ring-grey-300 shadow-[0_24px_60px_-32px_rgba(14,22,40,0.18)] overflow-hidden">
        <div id="cal-facade" className="flex flex-col items-center justify-center text-center px-6 py-16 md:py-20 min-h-[460px]">
          <span className="flex items-center justify-center w-14 h-14 rounded-full bg-navy-100 text-navy-950">
            <svg className="w-6 h-6" aria-hidden="true"><use href="#i-calendar-plus" /></svg>
          </span>
          <h3 className="mt-6 text-2xl font-semibold text-navy-950 tracking-tightish">Book a callback</h3>
          <button type="button" id="cal-load-btn" data-track="book_click" data-track-location="booking_facade" className="btn btn-md btn-primary mt-8">
            Book a call
          </button>
        </div>
        <div id="cal-callback-inline" className="cal-inline min-h-[620px] md:min-h-[720px] rounded-[2px] overflow-hidden m-1" aria-label="Booking calendar" hidden />
      </div>
      <p className="mt-3 text-xs text-grey-600">Booking does not imply instruction.</p>
    </div>
  )
}

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }))
}

// Slugs outside generateStaticParams resolve to the 404 page.
export const dynamicParams = false

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const insight = getInsight(params.slug)
  if (!insight) return {}
  return {
    title: { absolute: insight.metaTitle },
    description: insight.metaDescription,
    alternates: { canonical: `/insights/${insight.slug}` },
    ...(PREVIEW_COMPACT_SLUGS.includes(insight.slug) ? { robots: { index: false, follow: false } } : {}),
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

  const bodyHtml = await renderInsightBody(insight.body)
  const heroDims = insight.heroImage ? imageDimensions(insight.heroImage) : null
  const reviewed = insight.dateModified !== insight.datePublished
  const isPreviewCompact = PREVIEW_COMPACT_SLUGS.includes(insight.slug) // TEMPORARY PREVIEW
  // TEMPORARY PREVIEW: cut the rendered body after the short answer (first blockquote) and at the
  // {{preview-card:*}} marker paragraphs so existing Card / ContactAside recipes can sit inside the article.
  const segments: PreviewSegment[] = isPreviewCompact ? previewSegments(bodyHtml) : [{ html: bodyHtml }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: insightJsonLd(insight, isPreviewCompact) }}
      />
      <section className={`hero hero--image hero--lead hero--page${isPreviewCompact ? ' hero--compact-preview' : ''}`}>
        <HeroUrgencyBanner />
        <div className="hero__panel hero__panel--content">
          <div className="hero__panel-inner">
            <h1 className="fluid-h1 font-semibold tracking-tight2 text-navy-950">
              {insight.title}
            </h1>
            <p className="mt-6 fluid-lead text-navy-700 max-w-prose">
              {insight.description}
            </p>
            <div className="mt-8 btn-row hero-cta-stack">
              <a
                href="tel:+447922247999"
                aria-label="Call Astons Law Chambers"
                data-track="call_click"
                data-track-location="insight_hero"
                className="btn btn-lg btn-primary btn-full hero-cta-call"
              >
                Call 07922 247 999
              </a>
              <a
                href="https://cal.com/astonslaw/callback?overlayCalendar=true"
                data-cal-link="astonslaw/callback"
                data-cal-namespace="callback"
                data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                aria-label="Book a consultation with Astons Law Chambers"
                data-track="book_click"
                data-track-location="insight_hero"
                className="btn btn-lg btn-primary btn-full hero-cta-book"
              >
                Book a Free Consultation
              </a>
              <div className="hero-cta-message-row">
                <a
                  href="https://wa.me/447922247999?text=I%20need%20legal%20support%20for..."
                  aria-label="Message Astons Law Chambers on WhatsApp"
                  data-track="whatsapp_click"
                  data-track-location="insight_hero"
                  className="btn btn-lg btn-secondary hero-cta-whatsapp"
                >
                  <svg aria-hidden="true" focusable="false">
                    <use href="#i-whatsapp" />
                  </svg>
                </a>
                <button
                  type="button"
                  aria-label="Send a message to Astons Law Chambers"
                  aria-haspopup="dialog"
                  data-open-home-message
                  data-track-location="insight_hero"
                  className="btn btn-lg btn-secondary btn-full hero-cta-message"
                >
                  Send a Message
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hero__panel hero__panel--media" aria-hidden="true" />
      </section>
      <HomeCharmBar slides={getCharmSlidesForPath(`/insights/${insight.slug}`)} />

      <article className="bg-white">
        {/* Body */}
        <div className="max-w-wide mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            <div className="lg:col-span-2">
              {insight.heroImage && (
                // eslint-disable-next-line @next/next/no-img-element -- deliberate: raw <img> keeps the Next Image Optimization API out of the critical path (security posture in .project/security-notes.md) and matches the site's existing image pattern; build-injected width/height prevent CLS.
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

              {/* Client-authored body: sanitised, heading-normalised HTML.
                  .insight-body owns all typography (styles/prose.css). */}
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
                      <PreviewContactCard
                        eyebrow={insight.asideCta.eyebrow}
                        text={insight.asideCta.headline}
                        location="insight_inline_cta"
                      />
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
                    <PreviewNoteCard>
                      If you or a loved one is facing a criminal offence it is advised that you speak to a legal professional. Call us on{' '}
                      <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location="insight_help_card" className={PREVIEW_LINK}>07922 247 999</a>
                      , or{' '}
                      <a {...PREVIEW_CAL_ATTRS} data-track="book_click" data-track-location="insight_help_card" className={PREVIEW_LINK}>book a consultation</a>
                      . Astons Law Chambers may also be contacted via{' '}
                      <a href="https://wa.me/447922247999" data-track="whatsapp_click" data-track-location="insight_help_card" className={PREVIEW_LINK}>Whatsapp</a>{' '}
                      or use the form below.
                    </PreviewNoteCard>
                    <PreviewBookingFacade />
                  </div>
                ),
              )}

              <p className="mt-12 text-sm text-grey-600 leading-relaxed border-t border-grey-300 pt-6">
                {!isPreviewCompact && (
                  <>
                    Written by {insight.author}, criminal barrister at Astons Law Chambers. Regulated by
                    the Bar Standards Board · Direct Access · Litigation Certificate.{' '}
                  </>
                )}
                <time dateTime={insight.datePublished}>Published {formatInsightDate(insight.datePublished)}</time>
                {reviewed && (
                  <>
                    {' · '}
                    <time dateTime={insight.dateModified}>last reviewed {formatInsightDate(insight.dateModified)}</time>
                  </>
                )}
                . This article is general information, not legal advice for a specific case.
              </p>
            </div>

            <div className="space-y-6 pa-aside self-start" data-track-loc="insight_aside">
              {isPreviewCompact && insight.asideCta ? (
                <PreviewContactCard
                  eyebrow={insight.asideCta.eyebrow}
                  text={insight.asideCta.headline}
                  location="insight_aside"
                />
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
                    If a case is live, call 07922 247 999 now for immediate support.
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
                    <a href="/insights" className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">All articles →</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* FINAL CONTACT STRIP — matches every content page (guides/about/etc.) */}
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
              <a href="https://wa.me/447922247999?text=I%20need%20legal%20support%20for..." data-track="whatsapp_click" data-track-location="insight_final_strip" className="btn btn-lg btn-on-dark w-full flex">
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
