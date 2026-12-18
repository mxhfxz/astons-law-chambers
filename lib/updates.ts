// Case updates — same Markdown + frontmatter contract as lib/insights.ts,
// read from content/updates/. Rendered by the insight article template.
import path from 'path'
import { loadAll, type Insight } from './insights'

export const updates: Insight[] = loadAll(path.join(process.cwd(), 'content', 'updates'))

export function getUpdate(slug: string): Insight | undefined {
  return updates.find((u) => u.slug === slug)
}
