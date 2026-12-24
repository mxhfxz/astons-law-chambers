// Server-side fill of the practice-area templates. Mirrors the prototype's
// renderPracticeAreaDetail / renderPracticeAreaIndex (preview/index.html),
// but produces the markup at build time instead of in the browser.
import { PracticeArea, practiceAreas, getAreaTitle } from './practice-areas'
import {
  SubPracticeArea,
  GrandchildPracticeArea,
  getSubAreaBySlug,
  subPracticeAreas,
} from './sub-practice-areas'
import { readSection } from './content'
import { contact } from './contact'

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Strip `[label](href)` markers to plain label text (FAQ schema / plain compare). */
function plainFromRich(s: string): string {
  return s.replace(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g, '$1')
}

/**
 * Escape plain text, then turn `[label](/path)` or `[label](https://…)` into
 * Body-recipe links. Used so PA copy can carry internal links without raw HTML.
 */
function rich(s: string): string {
  const re = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g
  let out = ''
  let i = 0
  for (const m of s.matchAll(re)) {
    const idx = m.index ?? 0
    out += esc(s.slice(i, idx))
    const href = m[2]
    const external = href.startsWith('http')
    out += `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ''} class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${esc(m[1])}</a>`
    i = idx + m[0].length
  }
  out += esc(s.slice(i))
  return out
}

/** Resolve a slug to its href, checking sub-pages first then top-level PAs. */
function resolveAreaHref(slug: string): string {
  const sub = getSubAreaBySlug(slug)
  if (sub) return `/practice-areas/${sub.parentSlug}/${sub.slug}`
  return `/practice-areas/${slug}`
}

/** Resolve a slug to its display title, checking sub-pages first then top-level PAs. */
function resolveAreaTitle(slug: string): string {
  const sub = getSubAreaBySlug(slug)
  if (sub) return sub.title
  return getAreaTitle(slug)
}

/** Consequence callout for a practice area. Renders the context block as a
 *  bordered card (single-column IA replacement for the old sidebar). Returns an
 *  empty string when the area has no `context`, so the template placeholder
 *  collapses rather than showing stray "—" binds. */
function contextCalloutHtml(area: PracticeArea): string {
  if (!area.context) return ''
  const { eyebrow, title, body } = area.context
  // Bordered card; lives inside the main column now (no full-width wrapper).
  return `<div class="bg-offwhite border border-grey-300 rounded p-6 md:p-8">
          <p class="text-xs font-semibold tracking-[0.12em] uppercase text-emergency-600">${esc(eyebrow)}</p>
          <p class="mt-2 text-lg font-semibold tracking-tightish text-navy-950">${esc(title)}</p>
          <p class="mt-2 text-navy-700 leading-relaxed">${rich(body)}</p>
        </div>`
}

/** Optional topic sections — same Body section recipe as process/actions.
 *  Each section is one job (NN/g chunking; CXL: each block removes uncertainty). */
function detailSectionsHtml(area: PracticeArea): string {
  if (!area.detailSections?.length) return ''
  return area.detailSections
    .map((section) => {
      const paras = section.paragraphs
        .map((p) => `<p class="text-navy-700 leading-relaxed max-w-3xl">${rich(p)}</p>`)
        .join('')
      const bullets = section.bullets?.length
        ? `<ul class="space-y-2">${section.bullets
            .map(
              (s) =>
                `<li class="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-grey-300 text-navy-700 leading-relaxed">${rich(s)}</li>`,
            )
            .join('')}</ul>`
        : ''
      return `<section>
                <h2 class="text-3xl md:text-4xl font-semibold tracking-tight2">${esc(section.heading)}</h2>
                <div class="mt-6 space-y-4">${paras}${bullets}</div>
              </section>`
    })
    .join('\n')
}

const BSB_REGISTER_HREF =
  'https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html'

/**
 * Mid-page “Why Astons Law Chambers” / instruct block — Body section recipe.
 * Copy stitched from existing approved home / about / DA footer strings
 * (unlock 2026-12-08). Placed after actions, before Get in touch / FAQ.
 */
function instructBlockHtml(): string {
  return `<section>
                <h2 class="text-3xl md:text-4xl font-semibold tracking-tight2">Why Astons Law Chambers</h2>
                <div class="mt-6 space-y-4 text-navy-700 leading-relaxed max-w-3xl">
                  <p>Astons Law Chambers is the barrister's practice of <a href="/about" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Ghulam Humayun</a>, a defence professional with nearly 20 years of experience handling criminal cases including violent offences, drug charges, fraud and more.</p>
                  <p>Barristers are usually instructed through a solicitor, however Astons Law Chambers may also be instructed directly from members of the public under the <a href="/direct-access" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Direct Access</a> scheme, meaning a client may instruct without first engaging a solicitor. On a suitable case the practice can conduct the litigation as well as the advocacy under its <a href="/authorised-to-conduct-litigation" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">litigation authorisation</a>.</p>
                  <p>Astons Law Chambers is regulated by the Bar Standards Board. Ghulam Humayun&rsquo;s practising authorisations for Public Access, conduct of litigation and Youth Courts appear on the Barristers&rsquo; Register.</p>
                  <p>Suitability for Direct Access is assessed during the first call.</p>
                  <ul class="space-y-2 text-sm">
                    <li><a href="${BSB_REGISTER_HREF}" target="_blank" rel="noopener" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">BSB Barristers&rsquo; Register entry &rarr;</a></li>
                    <li><a href="/about" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">About &rarr;</a></li>
                    <li><a href="/private-criminal-defence" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Private Criminal Defence &rarr;</a></li>
                    <li><a href="/direct-access" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Learn more about Direct Access &rarr;</a></li>
                  </ul>
                </div>
              </section>`
}

/** Default Direct Access footer (all PA pages). */
function directAccessFooterHtml(): string {
  return `<div class="pt-4 border-t border-grey-300">
                <p class="text-navy-700 leading-relaxed">
                  Astons Law Chambers is authorised under the Bar Standards Board's Public Access scheme to accept instructions directly from members of the public. The practice is also <a href="/authorised-to-conduct-litigation" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">authorised to conduct litigation</a>, so the case can be run end-to-end without a separate solicitor. Suitability is assessed during the first call; where a solicitor is needed, Astons Law Chambers will say so and refer where useful.
                </p>
                <a href="/direct-access" class="mt-3 inline-block text-base font-medium text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Learn more about Direct Access &rarr;</a>
              </div>`
}

/** Card for a sub-practice-area. Same markup as cardHtml but the href points
 *  at the nested route (/practice-areas/[parent]/[slug]) and the heading is an
 *  h3 (it sits under the section's h2). */
function subPageCardHtml(a: SubPracticeArea): string {
  return `<li><a href="/practice-areas/${a.parentSlug}/${a.slug}" class="block bg-offwhite border border-grey-300 rounded p-6 md:p-8 h-full hover:bg-white transition-colors group">
        <h3 class="text-xl font-semibold tracking-tight2">${esc(a.title)}</h3>
        <p class="mt-3 text-base text-navy-700 leading-relaxed">${esc(a.cardSummary)}</p>
        <span class="mt-4 inline-flex items-center gap-2 text-base font-medium text-navy-950">
          <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2">Learn more</span>
          <span aria-hidden="true" class="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:transform-none">→</span>
        </span>
      </a></li>`
}

/** Grid of sub-offence cards for a parent practice area, in the same card grid
 *  used on the homepage and the practice-areas index. Returns an empty string
 *  when the area has no sub-pages, so the template placeholder simply collapses
 *  on childless pages and on the sub-pages themselves. */
function subPageGridHtml(parentSlug: string): string {
  const subs = subPracticeAreas.filter((s) => s.parentSlug === parentSlug)
  // Offences covered without a page yet: plain 6px tags in a soft panel under the grid
  // (Mahfuz, 2026-12-24). No heading, so no new copy beyond the approved names.
  const also = practiceAreas.find((a) => a.slug === parentSlug)?.alsoCovered ?? []
  if (subs.length === 0 && also.length === 0) return ''
  const cards = subs.map(subPageCardHtml).join('')
  const alsoHtml = also.length
    ? `
          <ul class="pa-also">${also.map((name) => `<li>${name}</li>`).join('')}</ul>`
    : ''
  // Sub-offence cards now use the grey bordered card style (matching the aside
  // Related/Guides cards, user 2026-06-16), so the grid is separated cards, not
  // a gapless divider grid.
  return `<section>
          <h2 class="text-3xl md:text-4xl font-semibold tracking-tight2">Offences we defend in this area</h2>
          ${cards ? `<ul class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">${cards}</ul>` : ''}${alsoHtml}
        </section>`
}

/** Slugs with no realistic "calling from a police station" scenario — these get
 *  no red box and no Guides card (user, 2026-06-09). Inquests = families, not
 *  arrest; Totting-up = penalty points / court. */
const NO_STATION_SCENARIO = new Set([
  'inquests',
  'totting-up',
  'exceptional-hardship-special-reasons',
])

/** Aside block 1 — the top CTA card. Custody-scenario pages get the RED police
 *  box (single Call button, the only side-panel CTA carrying an icon). All other
 *  pages get the blue Astons box (Call + Book, no icons). User 2026-06-16. */
function asideCtaBoxHtml(slug: string): string {
  if (NO_STATION_SCENARIO.has(slug)) {
    return `<div class="bg-navy-950 text-white rounded p-6">
          <p class="text-lg font-semibold tracking-tightish">Book a consultation or call for legal support today</p>
          <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location="practice_area_aside" class="btn btn-md btn-inverse w-full mt-4 flex">
            Call now
          </a>
          <a href="https://cal.com/astonslaw/callback?overlayCalendar=true" data-cal-link="astonslaw/callback" data-cal-namespace="callback" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}' aria-label="Book a consultation with Astons Law Chambers" data-track="book_click" data-track-location="practice_area_aside" class="btn btn-md btn-on-dark w-full mt-3 flex">
            Book a consultation
          </a>
        </div>`
  }
  return `<div class="bg-emergency-500 text-white rounded p-6">
          <p class="text-lg font-semibold tracking-tightish">Police station representation available 24/7</p>
          <a href="tel:+447922247999" aria-label="Call Astons Law Chambers" data-track="call_click" data-track-location="practice_area_aside" class="btn btn-md btn-inverse-emergency w-full mt-4">
            Call now
          </a>
        </div>`
}

/** Related-areas link list (user rule, 2026-06-09):
 *  - sub-page        → parent, then sibling sub-pages
 *  - top-level w/ children → its child sub-pages
 *  - top-level w/o children → existing curated `related[]` (fallback, so the
 *    aside never collapses to empty). */
function relatedItemsHtml(
  area: PracticeArea,
  parentInfo?: { slug: string; title: string },
): string {
  const links: Array<{ href: string; title: string }> = []
  if (parentInfo) {
    links.push({ href: `/practice-areas/${parentInfo.slug}`, title: parentInfo.title })
    for (const s of subPracticeAreas.filter((s) => s.parentSlug === parentInfo.slug && s.slug !== area.slug)) {
      links.push({ href: `/practice-areas/${s.parentSlug}/${s.slug}`, title: s.title })
    }
  } else {
    const children = subPracticeAreas.filter((s) => s.parentSlug === area.slug)
    if (children.length > 0) {
      for (const c of children) {
        links.push({ href: `/practice-areas/${c.parentSlug}/${c.slug}`, title: c.title })
      }
    } else {
      for (const slug of area.related) {
        links.push({ href: resolveAreaHref(slug), title: resolveAreaTitle(slug) })
      }
    }
  }
  return links
    .map(
      (l) =>
        `<li><a href="${l.href}" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${esc(l.title)} &rarr;</a></li>`,
    )
    .join('')
}

/** Aside block 2 — Related areas card. */
function asideRelatedHtml(
  area: PracticeArea,
  parentInfo?: { slug: string; title: string },
): string {
  const items = relatedItemsHtml(area, parentInfo)
  if (!items) return ''
  return `<div class="bg-offwhite border border-grey-300 rounded p-6">
          <p class="text-xs font-semibold tracking-[0.12em] uppercase text-grey-600">Related areas</p>
          <ul class="mt-3 space-y-2 text-sm">${items}</ul>
        </div>`
}

/** Aside block 3 — Guides card. Shown only where a relevant guide exists. The
 *  two current guides are arrest/interview guides, so they map to the same set
 *  as the red box. Coded but not rendered elsewhere until a relevant guide is
 *  added (user, 2026-06-09). */
function asideGuidesHtml(slug: string): string {
  if (NO_STATION_SCENARIO.has(slug)) return ''
  return `<div class="bg-offwhite border border-grey-300 rounded p-6">
          <p class="text-xs font-semibold tracking-[0.12em] uppercase text-grey-600">Guides</p>
          <ul class="mt-3 space-y-2 text-sm">
            <li><a href="/guides/first-24-hours-after-arrest" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">First 24 hours after an arrest →</a></li>
            <li><a href="/guides/do-i-need-a-lawyer-at-a-voluntary-police-interview" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Do I need a lawyer at a voluntary interview? →</a></li>
          </ul>
        </div>`
}

/** Aside block 4 — Related articles (insights / product pages). Per-area
 *  `asideArticles` only; empty when unset. Unlock 2026-12-08. */
function asideArticlesHtml(area: PracticeArea): string {
  if (!area.asideArticles?.length) return ''
  const items = area.asideArticles
    .map(
      (a) =>
        `<li><a href="${esc(a.href)}" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${esc(a.label)} &rarr;</a></li>`,
    )
    .join('')
  return `<div class="bg-offwhite border border-grey-300 rounded p-6">
          <p class="text-xs font-semibold tracking-[0.12em] uppercase text-grey-600">Related</p>
          <ul class="mt-3 space-y-2 text-sm">${items}
            <li><a href="/insights" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">All articles &rarr;</a></li>
          </ul>
        </div>`
}

/** One parent row on the practice-areas hub: HomeTrustBand 50/50.
 *  Left = H2 (Body.sectionHeading) + cardSummary; right = child H4 + summary
 *  with #i-arrow-right after the name (user 2026-12-05). */
function indexParentSectionHtml(opts: {
  id: string
  href: string
  title: string
  summary: string
  children: Array<{ href: string; title: string; summary: string }>
}): string {
  const childrenHtml =
    opts.children.length === 0
      ? '<div class="pa-index-children"></div>'
      : `<div class="pa-index-children">${opts.children
          .map(
            (c) => `<a href="${c.href}" class="pa-index-child block group" data-track="practice_area_click" data-track-location="practice_areas_index_sub">
            <h4 class="flex items-center justify-between gap-3 text-lg font-semibold tracking-tightish text-navy-950">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2">${esc(c.title)}</span>
              <svg class="w-4 h-4 shrink-0 text-navy-950" aria-hidden="true" focusable="false"><use href="#i-arrow-right"/></svg>
            </h4>
            <p class="mt-3 text-base text-navy-700 leading-relaxed">${esc(c.summary)}</p>
          </a>`,
          )
          .join('')}</div>`

  return `<section class="bg-white pa-index-parent" aria-labelledby="${esc(opts.id)}">
        <div class="home-trust-band max-w-wide mx-auto px-6 py-16 md:py-20">
          <div class="home-trust-band__grid pa-index-parent__grid">
            <div>
              <h2 id="${esc(opts.id)}" class="text-3xl md:text-4xl font-semibold tracking-tight2"><a href="${opts.href}" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">${esc(opts.title)}</a></h2>
              <p class="mt-3 text-base text-navy-700 leading-relaxed">${esc(opts.summary)}</p>
            </div>
            ${childrenHtml}
          </div>
        </div>
      </section>`
}

/** Police red card for the PA hub. Chrome = PracticeAside red box. Sits in the
 *  right half of the Cases We Handle 50/50 row (test, user 2026-12-05). */
function indexPoliceStationCardHtml(): string {
  // Div shell (not wrapping <a>) so mobile Call Now can sit under Learn more without nested links.
  return `<div id="pa-index-police-station" class="bg-emergency-500 text-white rounded p-6 md:p-8 h-full">
            <span class="pa-index-police-pill">Available 24 hours</span>
            <h3 class="mt-2 text-xl font-semibold tracking-tight2">Police Station Representation</h3>
            <p class="mt-3 text-base leading-relaxed text-white/90">Attendance at the station, before the interview begins.</p>
            <a href="tel:+447922247999" aria-label="Call Astons Law Chambers on 07922 247 999" data-track="call_click" data-track-location="practice_areas_index_police" class="btn btn-md btn-inverse-emergency w-full mt-4 md:hidden">
              Call Now
            </a>
            <a href="tel:+447922247999" aria-label="Call Astons Law Chambers on 07922 247 999" data-track="call_click" data-track-location="practice_areas_index_police_desktop" class="btn btn-md btn-inverse-emergency w-full mt-4 hidden md:inline-flex">
              Call 07922 247 999 for immediate support
            </a>
            <a href="/police-station-representation" data-track="practice_area_click" data-track-location="practice_areas_index_police_more" class="btn btn-md btn-on-dark w-full mt-3">
              Learn more
            </a>
          </div>`
}

/** Practice-areas index: 50/50 parent sections (not Card grid). Criminal Defence
 *  omitted. Police red card injected into Cases We Handle 50/50 right column. */
export function renderPracticeAreaIndex(): string {
  const html = readSection('practice-areas').replace(
    '<!-- PA_INDEX_POLICE_CARD -->',
    indexPoliceStationCardHtml(),
  )
  const sections = practiceAreas
    .filter((a) => a.slug !== 'criminal-defence')
    .map((a) =>
      indexParentSectionHtml({
        id: `pa-index-${a.slug}`,
        href: `/practice-areas/${a.slug}`,
        title: a.title,
        summary: a.cardSummary,
        children: subPracticeAreas
          .filter((s) => s.parentSlug === a.slug)
          .map((s) => ({
            href: `/practice-areas/${s.parentSlug}/${s.slug}`,
            title: s.title,
            summary: s.cardSummary,
          })),
      }),
    )
  return html.replace('<!-- Populated by JS from PRACTICE_AREAS -->', sections.join('\n'))
}

/** Get-in-touch CTA banner. Placed just below the intro when the page has no
 *  context callout, or directly above the FAQ when it does — so the two grey
 *  boxes never sit adjacent at the top (user, 2026-06-09). Copy is the
 *  user-authored banner copy. */
function getInTouchBannerHtml(): string {
  return `<div class="bg-offwhite border border-grey-300 rounded p-6 md:p-8">
                <p class="text-xl font-semibold tracking-tight2 text-navy-950">Get in touch</p>
                <p class="mt-3 text-navy-700 leading-relaxed">Book a consultation or call for legal support today</p>
                <div class="cta-actions">
                  <a href="https://cal.com/astonslaw/callback?overlayCalendar=true" data-cal-link="astonslaw/callback" data-cal-namespace="callback" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}' aria-label="Book a consultation with Astons Law Chambers" data-track="book_click" data-track-location="practice_area_get_in_touch" class="btn btn-md btn-primary flex">
                    Book a consultation
                  </a>
                  <div class="md:hidden">
                    <a href="tel:+447922247999" aria-label="Call Astons Law Chambers on 07922 247 999" data-track="call_click" data-track-location="practice_area_get_in_touch" class="btn btn-md btn-secondary flex">
                      Call now
                    </a>
                  </div>
                  <a href="${contact.whatsappHref}" aria-label="Send a message on WhatsApp" data-track="whatsapp_click" data-track-location="practice_area_get_in_touch" class="btn btn-md btn-secondary flex">
                    Send a message
                  </a>
                </div>
              </div>`
}

/** Optional hero support line under H1 (Hero.copy). Per-area `heroLead` wins;
 *  else Violent Crimes parent + subs — user unlock 2026-12-05. 🚩 24/7 + legal aid. */
function heroLeadHtml(area: PracticeArea, parentSlug?: string): string {
  if (area.heroLead) {
    return `<p class="mt-6 fluid-lead text-navy-700 max-w-prose">${rich(area.heroLead)}</p>`
  }
  const isViolentCrimes =
    area.slug === 'violent-crimes' || parentSlug === 'violent-crimes'
  if (!isViolentCrimes) return ''
  return `<p class="mt-6 fluid-lead text-navy-700 max-w-prose">Emergency defence and 24/7 police station representation available. <a href="/legal-aid" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">Legal Aid</a> can be arranged*, call <a href="tel:+447922247999" aria-label="Call Astons Law Chambers on 07922 247 999" data-track="call_click" data-track-location="practice_area_hero_lead" class="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2">07922 247 999</a> to discuss your case</p>`
}

/** Internal: builds the detail page HTML from the pa-detail template.
 *  Accepts an optional parentInfo for sub-pages that need a 4-level breadcrumb. */
function buildDetailHtml(
  area: PracticeArea,
  parentInfo?: { slug: string; title: string },
): string {
  let html = readSection('pa-detail')

  const setVal = (name: string, value: string) => {
    html = html.replace(
      new RegExp(`(data-bind="${name}"\\s*>)\\s*—\\s*(<)`, 'g'),
      `$1${esc(value)}$2`,
    )
  }

  if (area.heroLocationPill) {
    html = html.replace(
      '<h1 class="fluid-h1 font-semibold tracking-tight2 text-navy-950" data-bind="title">—</h1>',
      `<h1 class="hero-h1-split fluid-h1 font-semibold tracking-tight2 text-navy-950"><span>${esc(area.heroHeading ?? area.title)}</span> <span class="hero-location-pill">${esc(area.heroLocationPill)}</span></h1>`,
    )
  }
  setVal('title', area.title)
  setVal('kicker', area.kicker)
  // Definition / situation may carry [label](/path) internal links.
  html = html.replace(
    /(data-bind="definition"\s*>)\s*—\s*(<)/g,
    `$1${rich(area.definition)}$2`,
  )
  html = html.replace(
    /(data-bind="situation"\s*>)\s*—\s*(<)/g,
    `$1${rich(area.situation)}$2`,
  )

  // Hero lead under H1 — per-area heroLead, else Violent Crimes family (2026-12-05).
  html = html.replace(
    '<!-- data-bind="hero-lead" -->',
    heroLeadHtml(area, parentInfo?.slug),
  )

  // Consequence callout: conditional — collapses to '' when the area has no
  // context, so context-less pages show nothing rather than literal "—" binds.
  html = html.replace('<!-- data-bind="context-callout" -->', contextCalloutHtml(area))

  // Optional mid-page topic sections — same Body section markup as S4/S5.
  html = html.replace(
    '<!-- data-bind="detail-sections" -->',
    detailSectionsHtml(area),
  )

  // S4 — "how a case proceeds". Prose when `processProse` is set (Option B,
  // 2026-06-06); otherwise the legacy numbered list, so un-migrated pages still
  // render during the page-by-page rewrite.
  setVal('process-heading', area.processHeading ?? 'How a case proceeds')
  const processBody = area.processProse
    ? area.processProse.map((p) => `<p>${rich(p)}</p>`).join('')
    : `<ol class="space-y-3 list-decimal pl-5">${area.process
        .map((s) => `<li>${rich(s)}</li>`)
        .join('')}</ol>`
  html = html.replace('data-bind="process-body"></div>', `data-bind="process-body">${processBody}</div>`)

  // S5 — how the defence is built. Prose when `actionsProse` is set; otherwise
  // the legacy bullet list.
  setVal('actions-heading', area.actionsHeading ?? 'How the defence is built')
  const actionsBody = area.actionsProse
    ? area.actionsProse.map((p) => `<p>${rich(p)}</p>`).join('')
    : `<ul class="space-y-2">${area.actions
        .map(
          (s) =>
            `<li class="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-grey-300">${rich(s)}</li>`,
        )
        .join('')}</ul>`
  html = html.replace('data-bind="actions-body"></div>', `data-bind="actions-body">${actionsBody}</div>`)

  // Who We Are / instruct — after actions, before Get in touch / FAQ (2026-12-08).
  html = html.replace(
    '<!-- data-bind="instruct-block" -->',
    area.showInstructBlock ? instructBlockHtml() : '',
  )

  // FAQ items — no chevron (not collapsible), user 2026-06-09.
  const faqs = area.faqs
    .map(
      (f) => `
        <div class="border-t border-grey-300 pt-4">
          <dt class="font-semibold tracking-tightish">${esc(f.q)}</dt>
          <dd class="mt-2 text-navy-700 leading-relaxed">${rich(f.a)}</dd>
        </div>`,
    )
    .join('')
  html = html.replace('data-bind="faqs"></dl>', `data-bind="faqs">${faqs}</dl>`)

  // Sub-offence grid: only on a top-level parent page (no parentInfo) that has
  // sub-pages. On sub-pages and childless areas the placeholder collapses to ''.
  const subGrid = parentInfo ? '' : subPageGridHtml(area.slug)
  html = html.replace('<!-- data-bind="subpages" -->', subGrid)

  // Get-in-touch banner placement: above the FAQ when a context callout is
  // present (avoids two adjacent grey boxes), otherwise in the top slot.
  const banner = getInTouchBannerHtml()
  html = html.replace('<!-- data-bind="cta-top" -->', area.context ? '' : banner)
  html = html.replace('<!-- data-bind="cta-above-faq" -->', area.context ? banner : '')

  // Direct Access footer — folded into instruct block when that block is shown.
  html = html.replace(
    '<!-- data-bind="direct-access-footer" -->',
    area.showInstructBlock ? '' : directAccessFooterHtml(),
  )

  // Right sticky aside: CTA box + related areas + guides + related articles.
  // Each block returns '' when it should not appear.
  const aside = [
    asideCtaBoxHtml(area.slug),
    asideRelatedHtml(area, parentInfo),
    asideGuidesHtml(area.slug),
    asideArticlesHtml(area),
  ]
    .filter(Boolean)
    .join('')
  html = html.replace('<!-- data-bind="aside" -->', aside)

  return html
}

/** Practice-area detail page for a given area. */
export function renderPracticeAreaDetail(area: PracticeArea): string {
  return buildDetailHtml(area)
}

/** Sub-practice-area detail page — same template, 4-level breadcrumb. */
export function renderSubPracticeAreaDetail(
  area: SubPracticeArea,
  parentTitle: string,
): string {
  return buildDetailHtml(area, { slug: area.parentSlug, title: parentTitle })
}

/** Third-level practice-area detail page (e.g. armed-robbery/sentencing). */
export function renderGrandchildPracticeAreaDetail(
  area: GrandchildPracticeArea,
  parentTitle: string,
): string {
  return buildDetailHtml(area, { slug: area.parentSlug, title: parentTitle })
}

/** FAQPage + BreadcrumbList + Service JSON-LD for a practice-area detail
 *  page. The Service node is the T1.4 add (safety-aware-implementation-
 *  plan.md, 2026-05-21).
 *
 *  Safety control: `provider` deliberately references `#organization`,
 *  NOT `#principal`. This keeps individual-attached service data off the
 *  knowledge graph, so an AI assistant composes "Astons Law Chambers
 *  offers X" rather than "Ghulam Humayun personally offers X at Y price".
 *  No `serviceOutput.employee`, no `provider.employee`, no Person link
 *  of any kind on Service nodes. */
export function practiceAreaJsonLd(area: PracticeArea): string {
  const pageUrl = `https://astonslaw.com/practice-areas/${area.slug}`
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: area.faqs.map((f) => ({
      '@type': 'Question',
      name: plainFromRich(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainFromRich(f.a) },
    })),
  }
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://astonslaw.com' },
      { '@type': 'ListItem', position: 2, name: 'Defence work', item: 'https://astonslaw.com/practice-areas' },
      {
        '@type': 'ListItem',
        position: 3,
        name: area.title,
        item: pageUrl,
      },
    ],
  }
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: area.title,
    description: area.cardSummary,
    serviceType: serviceTypeFor(area.slug),
    provider: { '@id': 'https://astonslaw.com/#organization' },
    areaServed: ['London', 'England', 'Wales'],
    audience: {
      '@type': 'Audience',
      audienceType: audienceTypeFor(area.slug),
    },
  }
  return JSON.stringify([faq, crumbs, service])
}

/** FAQPage + BreadcrumbList (4-level) + Service JSON-LD for sub-practice-area
 *  detail pages. Same safety controls as practiceAreaJsonLd. */
export function subPracticeAreaJsonLd(
  area: SubPracticeArea,
  parentTitle: string,
): string {
  const pageUrl = `https://astonslaw.com/practice-areas/${area.parentSlug}/${area.slug}`
  const parentUrl = `https://astonslaw.com/practice-areas/${area.parentSlug}`
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: area.faqs.map((f) => ({
      '@type': 'Question',
      name: plainFromRich(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainFromRich(f.a) },
    })),
  }
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://astonslaw.com' },
      { '@type': 'ListItem', position: 2, name: 'Defence work', item: 'https://astonslaw.com/practice-areas' },
      { '@type': 'ListItem', position: 3, name: parentTitle, item: parentUrl },
      { '@type': 'ListItem', position: 4, name: area.title, item: pageUrl },
    ],
  }
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: area.title,
    description: area.cardSummary,
    serviceType: serviceTypeFor(area.slug),
    provider: { '@id': 'https://astonslaw.com/#organization' },
    areaServed: ['London', 'England', 'Wales'],
    audience: {
      '@type': 'Audience',
      audienceType: 'Defendants in criminal proceedings, England and Wales',
    },
  }
  return JSON.stringify([faq, crumbs, service])
}

/** FAQPage + BreadcrumbList (5-level) + Service JSON-LD for third-level
 *  practice-area pages (e.g. /practice-areas/violent-crimes/armed-robbery/sentencing). */
export function grandchildPracticeAreaJsonLd(
  area: GrandchildPracticeArea,
  parentTitle: string,
  subParentTitle: string,
): string {
  const parentUrl = `https://astonslaw.com/practice-areas/${area.parentSlug}`
  const subParentUrl = `${parentUrl}/${area.parentSubSlug}`
  const pageUrl = `${subParentUrl}/${area.slug}`
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: area.faqs.map((f) => ({
      '@type': 'Question',
      name: plainFromRich(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainFromRich(f.a) },
    })),
  }
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://astonslaw.com' },
      { '@type': 'ListItem', position: 2, name: 'Defence work', item: 'https://astonslaw.com/practice-areas' },
      { '@type': 'ListItem', position: 3, name: parentTitle, item: parentUrl },
      { '@type': 'ListItem', position: 4, name: subParentTitle, item: subParentUrl },
      { '@type': 'ListItem', position: 5, name: area.title, item: pageUrl },
    ],
  }
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: area.title,
    description: area.cardSummary,
    serviceType: serviceTypeFor(area.slug),
    provider: { '@id': 'https://astonslaw.com/#organization' },
    areaServed: ['London', 'England', 'Wales'],
    audience: {
      '@type': 'Audience',
      audienceType: 'Defendants in criminal proceedings, England and Wales',
    },
  }
  return JSON.stringify([faq, crumbs, service])
}

/** serviceType is a short human-readable label for the legal service the
 *  page describes. Covers top-level PAs and sub-pages; defaults catch-all. */
function serviceTypeFor(slug: string): string {
  const types: Record<string, string> = {
    'criminal-defence': 'Criminal defence lawyer (direct access), London',
    'violent-crimes': 'Criminal defence lawyer for violent crime allegations, London',
    'youth-crimes': 'Criminal defence lawyer for clients under 18, Youth Court, London',
    'driving-offences': 'Criminal defence lawyer for driving offences, London',
    'drug-offences': 'Criminal defence lawyer for drug offences, London',
    'inquests': "Inquest representation by a lawyer, Coroner's Court, London",
    'fraud': 'Criminal defence lawyer for fraud and financial crime, London',
    'sexual-offences': 'Criminal defence lawyer for sexual offence allegations, London',
    'drink-driving': 'Criminal defence for drink driving and failure to provide specimen charges',
    'drug-driving': 'Criminal defence for drug driving under section 5A',
    'totting-up': 'Criminal defence for speeding and totting-up bans',
    'exceptional-hardship-special-reasons':
      'Criminal defence for exceptional hardship and special reasons arguments',
    'abh': 'Criminal defence for ABH charges, London',
    'gbh': 'Criminal defence lawyer for GBH charges, London',
    'knife-crime': 'Criminal defence lawyer for knife and bladed article offences, London',
    'domestic-abuse': 'Criminal defence lawyer for domestic abuse allegations, London',
    'robbery': 'Criminal defence lawyer for robbery charges, London',
    'armed-robbery': 'Criminal defence lawyer for armed robbery charges, London',
    'common-assault': 'Criminal defence lawyer for common assault and battery charges, London',
    'sentencing': 'Criminal defence for armed robbery sentencing, England and Wales',
    'possession-with-intent': 'Criminal defence lawyer for possession with intent to supply, London',
    'drug-supply': 'Criminal defence lawyer for drug supply charges, London',
    'county-lines': 'Criminal defence lawyer for county lines charges, London',
    'rape': 'Criminal defence lawyer for rape allegations, London',
    'sexual-assault': 'Criminal defence lawyer for sexual assault allegations, London',
    'indecent-images': 'Criminal defence lawyer for indecent images allegations, London',
    'historic-allegations': 'Criminal defence lawyer for historic sexual offence allegations, London',
    'grooming': 'Criminal defence lawyer for sexual grooming allegations, London',
  }
  return types[slug] ?? 'Criminal defence lawyer (direct access), London'
}

/** Inquests serve families and interested persons, not defendants; the
 *  other PAs serve defendants. Audience phrasing reflects that. */
function audienceTypeFor(slug: string): string {
  if (slug === 'inquests') {
    return 'Families and interested persons in coronial proceedings, England and Wales'
  }
  return 'Defendants in criminal proceedings, England and Wales'
}
