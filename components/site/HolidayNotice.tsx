'use client'

import { useEffect, useState } from 'react'
import { contact } from '@/lib/contact'
import { holidayNotice as n } from '@/lib/holiday-notice'

/**
 * Christmas / New Year hours card under the nav. Floats over the top of the hero (zero-height
 * anchor), so showing or closing it never shifts the page. 10s bar slides along the bottom,
 * paused on hover/focus; reduced-motion users get no auto-dismiss (close with X).
 * Once closed it stays closed for the visit (sessionStorage). Stops after `showUntil`.
 */
export function HolidayNotice() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (Date.now() > Date.parse(n.showUntil)) return
    try {
      if (sessionStorage.getItem(n.storageKey)) return
    } catch {
      /* storage blocked: still show */
    }
    setOpen(true)
  }, [])

  function close() {
    setOpen(false)
    try {
      sessionStorage.setItem(n.storageKey, '1')
    } catch {
      /* ignore */
    }
  }

  if (!open) return null

  return (
    <div className="holiday-notice-anchor">
      <section className="holiday-notice" aria-labelledby="holiday-notice-title">
        <p id="holiday-notice-title" className="holiday-notice__title">
          {n.heading}
        </p>
        <p className="holiday-notice__body">
          {n.bodyBefore}
          <a
            href={contact.phoneTel}
            data-track="call_click"
            data-track-location="holiday_notice"
            className="holiday-notice__call"
          >
            {n.callLabel}
          </a>
        </p>
        <button type="button" className="holiday-notice__close" aria-label={n.closeLabel} onClick={close}>
          <svg aria-hidden="true" focusable="false">
            <use href="#i-x" />
          </svg>
        </button>
        <span
          className="holiday-notice__timer"
          aria-hidden="true"
          onAnimationEnd={close}
        />
      </section>
    </div>
  )
}
