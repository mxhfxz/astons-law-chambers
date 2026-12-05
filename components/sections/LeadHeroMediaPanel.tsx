import { HeroMediaAttribution } from '@/components/sections/HeroMediaAttribution'
import { heroMedia } from '@/lib/hero-media'

export function LeadHeroMediaPanel({
  fetchPriority = 'auto',
}: {
  fetchPriority?: 'high' | 'auto' | 'low'
}) {
  return (
    <div className="hero__panel hero__panel--media">
      <img
        className="hero__media-img"
        src={heroMedia.src}
        alt={heroMedia.alt}
        width={heroMedia.width}
        height={heroMedia.height}
        decoding="async"
        fetchPriority={fetchPriority}
      />
      <HeroMediaAttribution />
    </div>
  )
}