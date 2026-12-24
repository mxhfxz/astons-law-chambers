'use client'

import HCaptcha from '@hcaptcha/react-hcaptcha'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact } from '@/lib/contact'
import { homeHelpForm } from '@/lib/home-help-form'
import { homeHeroFormRules, nationalPhoneDigits, toE164UkPhone } from '@/lib/home-hero'
import type { SituationId } from '@/lib/home-page'
import { trackEvent } from '@/lib/track'
import { HCAPTCHA_SITEKEY, submitToWeb3Forms } from '@/lib/web3forms'

type Errors = { name?: string; phone?: string; details?: string }

const PLACEMENT = 'home_callback'

function CallLink({ location }: { location: string }) {
  return (
    <a href={contact.phoneTel} data-track="call_click" data-track-location={location} className="hp-link">
      {contact.phone}
    </a>
  )
}

/**
 * Call-back request at the foot of the homepage, in two steps: pick a situation, then
 * name, phone and optional details. Arrest leads with the phone. Same delivery and
 * events as HomeHelpForm; copy from lib/home-help-form.ts only.
 */
export function HomeCallback({ placement = PLACEMENT }: { placement?: string } = {}) {
  const { contact: copy, errors: errorCopy, success } = homeHelpForm
  const [situation, setSituation] = useState<SituationId | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const started = useRef(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const detailsRef = useRef<HTMLTextAreaElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const stepRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  const label = homeHelpForm.options.find((item) => item.id === situation)?.label
  const track = (event: string, step?: string) =>
    trackEvent(event, { placement, option: situation ?? undefined, step })

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  // Move focus to the new step heading after a choice or Change, never on first load.
  useEffect(() => {
    if (moved.current) stepRef.current?.focus()
  }, [situation])

  function choose(id: SituationId) {
    moved.current = true
    setSituation(id)
    if (!started.current) {
      started.current = true
      trackEvent('lead_form_start', { placement, option: id })
    }
  }

  function change() {
    track('lead_form_step', 'change_option')
    moved.current = true
    setErrors({})
    setStatus('idle')
    setSituation(null)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    track('lead_form_submit_click')
    const digits = nationalPhoneDigits(phone).length
    const next: Errors = {}
    if (!name.trim()) next.name = errorCopy.name
    if (digits < homeHeroFormRules.phoneNationalMin || digits > homeHeroFormRules.phoneNationalMax)
      next.phone = errorCopy.phone
    if (details.length > homeHeroFormRules.messageMax) next.details = errorCopy.details
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      track('lead_form_invalid', first)
      const field = next.name ? nameRef : next.phone ? phoneRef : detailsRef
      field.current?.focus()
      return
    }
    track('lead_form_captcha_show')
    setStatus('sending')
  }

  async function send(captchaToken: string) {
    const result = await submitToWeb3Forms({
      first_name: name.trim(),
      last_name: '',
      phone: toE164UkPhone(phone),
      message: [label, details.trim()].filter(Boolean).join('\n\n'),
      captchaToken,
    })
    track(result.ok ? 'lead_form_success' : 'lead_form_fail')
    setStatus(result.ok ? 'sent' : 'failed')
  }

  if (status === 'sent') {
    return (
      <div className="hp-form" role="status">
        <h3 ref={doneRef} tabIndex={-1} className="hp-form__heading">
          {success.heading}
        </h3>
        <p>
          {success.before}
          {`0${nationalPhoneDigits(phone)}`}
          {success.after}
          <CallLink location="home_callback_success" />.
        </p>
        <p className="hp-small">{success.legal}</p>
      </div>
    )
  }

  // Step 1: four situations and Something else, as buttons.
  if (!situation) {
    return (
      <div className="hp-form">
        <h3 ref={stepRef} tabIndex={-1} className="hp-form__heading">
          {homeHelpForm.heading}
        </h3>
        <ul className="home-help-form__options">
          {homeHelpForm.options.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => choose(item.id)}
                className={`btn btn-md ${item.id === 'arrest' ? 'btn-primary' : 'btn-secondary'} home-help-form__option`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const isUrgent = situation === 'arrest'
  const isOther = situation === 'other'

  const field = (key: keyof Errors) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `callback-${key}-error` : undefined,
    className: `hp-input${errors[key] ? ' hp-input--error' : ''}`,
  })
  const error = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`callback-${key}-error`} className="hp-error" role="alert">
        {errors[key]}
      </p>
    ) : null

  return (
    <form className="hp-form" onSubmit={onSubmit} noValidate>
      <p className="home-help-form__chosen">
        <span>{label}</span>
        <button type="button" onClick={change} className="hp-link">
          {homeHelpForm.change}
        </button>
      </p>
      <h3 ref={stepRef} tabIndex={-1} className="hp-form__heading">
        {isUrgent ? homeHelpForm.urgent.heading : copy.heading}
      </h3>
      {isUrgent ? (
        <>
          <p>{homeHelpForm.urgent.body}</p>
          <a
            href={contact.phoneTel}
            data-track="call_click"
            data-track-location="home_callback_arrest"
            className="btn btn-lg btn-primary btn-full"
          >
            {homeHelpForm.urgent.call}
          </a>
          <p>{homeHelpForm.urgent.fallback}</p>
        </>
      ) : null}
      <div className="hp-form__pair">
        <div className="hp-field">
          <label htmlFor="callback-name">{copy.name}</label>
          <input
            ref={nameRef}
            id="callback-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            {...field('name')}
          />
          {error('name')}
        </div>
        <div className="hp-field">
          <label htmlFor="callback-phone">{copy.phone}</label>
          <input
            ref={phoneRef}
            id="callback-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            {...field('phone')}
          />
          {error('phone')}
        </div>
      </div>
      <div className="hp-field">
        <label htmlFor="callback-details">{isOther ? copy.detailsOther : copy.details}</label>
        <textarea
          ref={detailsRef}
          id="callback-details"
          name="details"
          rows={3}
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          {...field('details')}
        />
        {error('details')}
      </div>
      {status === 'sending' ? (
        <HCaptcha
          sitekey={HCAPTCHA_SITEKEY}
          reCaptchaCompat={false}
          onVerify={(token) => void send(token)}
          onError={() => setStatus('failed')}
        />
      ) : null}
      <button
        type="submit"
        className={`btn btn-lg ${isUrgent ? 'btn-secondary' : 'btn-primary'} btn-full`}
        disabled={status === 'sending'}
        aria-busy={status === 'sending'}
      >
        {status === 'sending' ? copy.sending : copy.submit}
      </button>
      {status === 'failed' ? (
        <p className="hp-error" role="alert">
          {errorCopy.failed}
          <CallLink location="home_callback_failed" />.
        </p>
      ) : null}
      <p className="hp-small">{success.legal}</p>
    </form>
  )
}
