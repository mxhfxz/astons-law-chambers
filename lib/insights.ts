// Insights articles — client-authored via Pages CMS (Markdown + YAML
// frontmatter, committed to content/insights/ on the content-staging branch).
// Parsed at build time. Mirrors the SHAPE of lib/guides.ts, but the source of
// truth is the Markdown files, not a hand-maintained array.
//
// AIRTIGHT CONTRACT — see .project/insights-cms-2026-05-22/airtight-design.md:
//  - Draft / invalid / unparseable articles are EXCLUDED and logged, never
//    thrown. One bad file can NEVER fail the production build (§7).
//  - Every optional field has a defined fallback, so a sparse article still
//    yields a complete page (§5).
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface Insight {
  slug: string
  /** H1 / headline — rendered by the route, never by the body. */
  title: string
  /** SEO <title> (layout template appends " — Astons Law Chambers"). */
  metaTitle: string
  /** SEO meta description. */
  metaDescription: string
  /** One-line summary — Article schema description + index card text. */
  description: string
  /** Visible byline. Defaults to the principal. */
  author: string
  /** Show the "Written by" byline. Defaults to true; `byline: false` in frontmatter hides it. */
  byline: boolean
  datePublished: string
  dateModified: string
  /** Optional hero image path under /insights/. null when absent. */
  heroImage: string | null
  heroAlt: string
  ogImage: string | null
  twitterImage: string | null
  /**
   * Optional per-article aside CTA box. null → the default "Speak to a
   * barrister" box. `emphasis` switches to the red station-urgency styling
   * used on the police-station page and the guide asides.
   */
  asideCta: { eyebrow: string | null; headline: string; emphasis: boolean } | null
  /**
   * Optional per-article "Related" links for the aside. null → the route's
   * default set. Each entry is an internal (/…) or absolute (http…) href + label.
   */
  related: { href: string; label: string }[] | null
  /**
   * Optional Q&A pairs mirrored into FAQPage JSON-LD (GEO/AI signal). null →
   * no FAQPage node emitted. These back the article's visible question sections;
   * they are not rendered as a separate on-page block.
   */
  faqs: { question: string; answer: string }[] | null
  /**
   * Schema profile. `cms` (default) keeps the minimal Article graph used for
   * Pages CMS articles. `hand` unlocks Article + FAQPage + BreadcrumbList for
   * in-repo hand-authored articles (FAQ only when `faqs` is set and matches
   * visible copy character-for-character).
   */
  schemaProfile: 'cms' | 'hand'
  /** Raw Markdown body — rendered to sanitised HTML by lib/render-insight.ts. */
  body: string
}

const DIR = path.join(process.cwd(), 'content', 'insights')
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DEFAULT_AUTHOR = 'Ghulam Humayun'

function strOr(v: unknown, fallback: string): string {
  return typeof v === 'string' && v.trim() ? v.trim() : fallback
}

function isValidISODate(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}/.test(v)) return false
  return !Number.isNaN(new Date(v).getTime())
}

/** Strip Markdown/HTML to plain text for excerpt + meta fallback. */
function toPlainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function excerpt(md: string, max = 155): string {
  const text = toPlainText(md)
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`
}

/** Parse the optional aside CTA block. Missing/invalid → null (default box). */
function parseAsideCta(v: unknown): Insight['asideCta'] {
  if (!v || typeof v !== 'object') return null
  const o = v as Record<string, unknown>
  const headline = typeof o.headline === 'string' ? o.headline.trim() : ''
  if (!headline) return null
  return {
    eyebrow: typeof o.eyebrow === 'string' && o.eyebrow.trim() ? o.eyebrow.trim() : null,
    headline,
    emphasis: o.emphasis === true,
  }
}

/** Parse the optional related-links list. Invalid entries are dropped; empty → null. */
function parseRelated(v: unknown): Insight['related'] {
  if (!Array.isArray(v)) return null
  const out = v.reduce<{ href: string; label: string }[]>((acc, it) => {
    if (!it || typeof it !== 'object') return acc
    const o = it as Record<string, unknown>
    const href = typeof o.href === 'string' ? o.href.trim() : ''
    const label = typeof o.label === 'string' ? o.label.trim() : ''
    if (href && label && /^(\/|https?:\/\/)/.test(href)) acc.push({ href, label })
    return acc
  }, [])
  return out.length ? out : null
}

/** Parse the optional FAQ list. Entries missing question or answer are dropped; empty → null. */
function parseFaqs(v: unknown): Insight['faqs'] {
  if (!Array.isArray(v)) return null
  const out = v.reduce<{ question: string; answer: string }[]>((acc, it) => {
    if (!it || typeof it !== 'object') return acc
    const o = it as Record<string, unknown>
    const question = typeof o.question === 'string' ? o.question.trim() : ''
    const answer = typeof o.answer === 'string' ? o.answer.trim() : ''
    if (question && answer) acc.push({ question, answer })
    return acc
  }, [])
  return out.length ? out : null
}

function warn(file: string, msg: string): void {
  // Surfaced in the build log; the content-staging review catches it pre-merge.
  console.warn(`[insights] skipped content/insights/${file}: ${msg}`)
}

function parseInsightFromFile(file: string, dir = DIR): Insight | null {
  const slug = file.replace(/\.md$/, '')
  try {
    const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf-8'))

    if (data.draft === true) return null
    if (!SLUG_RE.test(slug)) {
      warn(file, `invalid slug "${slug}"`)
      return null
    }
    if (typeof data.title !== 'string' || !data.title.trim()) {
      warn(file, 'missing title')
      return null
    }
    if (!isValidISODate(data.datePublished)) {
      warn(file, 'missing/invalid datePublished')
      return null
    }
    if (typeof content !== 'string' || !content.trim()) {
      warn(file, 'empty body')
      return null
    }

    const title = data.title.trim()
    const description = strOr(data.description, excerpt(content))
    const schemaProfile = data.schemaProfile === 'hand' ? 'hand' : 'cms'

    return {
      slug,
      title,
      metaTitle: strOr(data.metaTitle, title),
      metaDescription: strOr(data.metaDescription, description).slice(0, 200),
      description,
      author: strOr(data.author, DEFAULT_AUTHOR),
      byline: data.byline !== false,
      datePublished: data.datePublished,
      dateModified: isValidISODate(data.dateModified) ? data.dateModified : data.datePublished,
      heroImage: strOr(data.heroImage, '') || null,
      heroAlt: strOr(data.heroAlt, ''),
      ogImage: strOr(data.ogImage, '') || null,
      twitterImage: strOr(data.twitterImage, '') || null,
      asideCta: parseAsideCta(data.asideCta),
      related: parseRelated(data.related),
      faqs: parseFaqs(data.faqs),
      schemaProfile,
      body: content,
    }
  } catch (err) {
    warn(file, `parse error: ${(err as Error).message}`)
    return null
  }
}

export function loadAll(dir = DIR): Insight[] {
  let files: string[]
  try {
    files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('.'))
  } catch {
    return [] // directory missing -> no insights; build unaffected
  }

  const out: Insight[] = []
  const seen = new Set<string>()

  for (const file of files) {
    const parsed = parseInsightFromFile(file, dir)
    if (!parsed) continue
    if (seen.has(parsed.slug)) {
      warn(file, `duplicate slug "${parsed.slug}"`)
      continue
    }
    seen.add(parsed.slug)
    out.push(parsed)
  }

  // newest first
  out.sort((a, b) => (a.datePublished < b.datePublished ? 1 : a.datePublished > b.datePublished ? -1 : 0))
  return out
}

export const insights: Insight[] = loadAll()

export function getInsight(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug)
}

export function formatInsightDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
