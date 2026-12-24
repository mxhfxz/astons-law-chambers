import { leadHeroPhoto } from '@/lib/lead-hero-actions'

/** Sub-page hero photo for TSX routes. Same markup as leadHeroPhotoHtml(). */
export function LeadHeroPhoto() {
  const p = leadHeroPhoto
  return (
    <div className="hero-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src}
        srcSet={p.srcSet}
        sizes={p.sizes}
        width={p.width}
        height={p.height}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
    </div>
  )
}
