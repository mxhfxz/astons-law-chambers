'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { HomeReview } from '@/lib/home-page'

const EVERY_MS = 5000

/**
 * Three reviews across on desktop, one on phones, moving along by one every 5 seconds.
 * Stays still when everything fits, for reduced motion, while hovered or focused, off screen,
 * after a swipe, or when paused with the button.
 */
export function HomeReviews({
  reviews,
  link,
  mark,
}: {
  reviews: readonly HomeReview[]
  link: ReactNode
  /** Google's own mark, shown on each card */
  mark?: ReactNode
}) {
  const row = useRef<HTMLUListElement>(null)
  const held = useRef(false)
  const [moves, setMoves] = useState(false)
  const [playing, setPlaying] = useState(true)

  /** Distance from one review to the next */
  const step = useCallback(() => {
    const list = row.current
    const first = list?.firstElementChild
    if (!list || !first) return 0
    return first.getBoundingClientRect().width + (parseFloat(getComputedStyle(list).columnGap) || 0)
  }, [])

  useEffect(() => {
    const list = row.current
    if (!list) return
    const measure = () => setMoves(step() * (reviews.length - 1) > list.clientWidth * 0.7)
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [reviews.length, step])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    const list = row.current
    if (!list || !moves || !playing) return
    let onScreen = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = Boolean(entry?.isIntersecting)
      },
      { threshold: 0.5 },
    )
    observer.observe(list)
    const timer = window.setInterval(() => {
      const size = step()
      if (!size || held.current || !onScreen || document.hidden) return
      let index = Math.round(list.scrollLeft / size)
      if (index >= reviews.length) {
        // Now on the repeated set: hop back to the matching originals, unseen
        index -= reviews.length
        list.scrollTo({ left: index * size, behavior: 'instant' })
      }
      list.scrollTo({ left: (index + 1) * size, behavior: 'smooth' })
    }, EVERY_MS)
    return () => {
      window.clearInterval(timer)
      observer.disconnect()
    }
  }, [moves, playing, reviews.length, step])

  const item = (review: HomeReview, repeat: boolean) => (
    <li key={`${review.name}${repeat ? '-repeat' : ''}`} aria-hidden={repeat || undefined}>
      <figure className="hp-review">
        <blockquote>
          <p>&ldquo;{review.quote}&rdquo;</p>
        </blockquote>
        <figcaption>
          {mark ? <span className="hp-review__mark">{mark}</span> : null}
          {review.name}
        </figcaption>
      </figure>
    </li>
  )

  return (
    <div className="hp-reviews">
      <ul
        ref={row}
        className="hp-reviews__row"
        style={{ '--show': Math.min(reviews.length, 3) } as CSSProperties}
        tabIndex={moves ? 0 : undefined}
        aria-label="Google Reviews"
        onMouseEnter={() => (held.current = true)}
        onMouseLeave={() => (held.current = false)}
        onFocus={() => (held.current = true)}
        onBlur={() => (held.current = false)}
        onTouchMove={() => setPlaying(false)}
      >
        {reviews.map((review) => item(review, false))}
        {moves ? reviews.map((review) => item(review, true)) : null}
      </ul>
      <div className="hp-reviews__foot">
        {link}
        {moves ? (
          <button
            type="button"
            className="hp-reviews__toggle"
            aria-label={playing ? 'Pause reviews' : 'Play reviews'}
            onClick={() => setPlaying((now) => !now)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d={playing ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11l9-5.5z'} fill="currentColor" />
            </svg>
          </button>
        ) : null}
      </div>
    </div>
  )
}
