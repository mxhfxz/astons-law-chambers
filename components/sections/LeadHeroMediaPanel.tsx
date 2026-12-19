import { HeroMediaAttribution } from '@/components/sections/HeroMediaAttribution'

export function LeadHeroMediaPanel(_props: {
  fetchPriority?: 'high' | 'auto' | 'low'
}) {
  return (
    <div className="hero__panel hero__panel--media">
      <HeroMediaAttribution />
    </div>
  )
}