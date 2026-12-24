'use client'

import HCaptcha from '@hcaptcha/react-hcaptcha'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact } from '@/lib/contact'
import { homeHelpForm, type HelpOption } from '@/lib/home-help-form'
import {
  homeHeroFormRules,
  nationalPhoneDigits,
  toE164UkPhone,
} from '@/lib/home-hero'
import { trackEvent } from '@/lib/track'
import { HCAPTCHA_SITEKEY, submitToWeb3Forms } from '@/lib/web3forms'

type FieldErrors = { name?: string; phone?: string; details?: string }

const PLACEMENT = 'home_help_form'

function CallLink({ location }: { location: string }) {
  return (
    <a
      href={contact.phoneTel}
      data-track="call_click"
      data-track-location={location}
      className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
    >
      {contact.phone}
    </a>
  )
}

/**
 * Homepage help form: pick a situation, then leave a name and number.
 * Being arrested leads with the phone. Same delivery (Web3Forms + hCaptcha) and
 * same lead_form_* events as HomeLeadForm; copy from lib/home-help-form.ts only.
 */
export function HomeHelpForm() {
  const { options, urgent, contact: copy, success, errors: errorCopy } = homeHelpForm
  const [option, setOption] = useState<HelpOption | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [showCaptcha, setShowCaptcha] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const captchaRef = useRef<HCaptcha>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const detailsRef = useRef<HTMLTextAreaElement>(null)
  const hasMoved = useRef(false)

  const track = (event: string, step?: string) =>
    trackEvent(event, { placement: PLACEMENT, option: option?.id, step })

  const isSent = status === 'sent'

  // Move focus to the new heading after each step, never on first load.
  useEffect(() => {
    if (hasMoved.current) headingRef.current?.focus()
  }, [option, isSent])

  function choose(next: HelpOption) {
    hasMoved.current = true
    setOption(next)
    trackEvent('lead_form_start', { placement: PLACEMENT, option: next.id })
  }

  function change() {
    track('lead_form_step', 'change_option')
    setErrors({})
    setShowCaptcha(false)
    setStatus('idle')
    setOption(null)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    track('lead_form_submit_click')

    const digits = nationalPhoneDigits(phone).length
    const next: FieldErrors = {}
    if (!name.trim()) next.name = errorCopy.name
    if (digits < homeHeroFormRules.phoneNationalMin || digits > homeHeroFormRules.phoneNationalMax)
      next.phone = errorCopy.phone
    if (details.length > homeHeroFormRules.messageMax) next.details = errorCopy.details
    setErrors(next)

    if (Object.keys(next).length > 0) {
      track('lead_form_invalid', Object.keys(next)[0])
      if (next.name) nameRef.current?.focus()
      else if (next.phone) phoneRef.current?.focus()
      else detailsRef.current?.focus()
      return
    }

    track('lead_form_captcha_show')
    setStatus('sending')
    setShowCaptcha(true)
  }

  async function send(captchaToken: string) {
    if (!option) return
    const result = await submitToWeb3Forms({
      first_name: name.trim(),
      last_name: '',
      phone: toE164UkPhone(phone),
      message: [option.label, details.trim()].filter(Boolean).join('\n\n'),
      captchaToken,
    })
    setShowCaptcha(false)
    track(result.ok ? 'lead_form_success' : 'lead_form_fail')
    setStatus(result.ok ? 'sent' : 'failed')
  }

  if (isSent) {
    return (
      <div className="hero-lead-form__confirmation" role="status">
        <span className="hero-lead-form__confirmation-icon" aria-hidden="true">
          <svg focusable="false">
            <use href="#i-check" />
          </svg>
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="hero-lead-form__form-heading home-help-form__heading">
          {success.heading}
        </h2>
        <p className="hero-lead-form__confirmation-body">
          {success.before}
          {`0${nationalPhoneDigits(phone)}`}
          {success.after}
          <CallLink location="home_help_success" />.
        </p>
        <p className="hero-lead-form__field-hint">{success.legal}</p>
      </div>
    )
  }

  if (!option) {
    return (
      <div className="home-help-form">
        <h2 ref={headingRef} tabIndex={-1} className="hero-lead-form__form-heading home-help-form__heading">
          {homeHelpForm.heading}
        </h2>
        <ul className="home-help-form__options">
          {options.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => choose(item)}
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

  const isUrgent = option.id === 'arrest'
  const isOther = option.id === 'other'

  return (
    <div className="home-help-form">
      <p className="home-help-form__chosen">
        <span>{option.label}</span>
        <button
          type="button"
          onClick={change}
          className="text-navy-950 underline underline-offset-4 decoration-1 hover:decoration-2"
        >
          {homeHelpForm.change}
        </button>
      </p>

      <h2 ref={headingRef} tabIndex={-1} className="hero-lead-form__form-heading home-help-form__heading">
        {isUrgent ? urgent.heading : copy.heading}
      </h2>

      {isUrgent ? (
        <>
          <p className="home-help-form__text">{urgent.body}</p>
          <a
            href={contact.phoneTel}
            data-track="call_click"
            data-track-location="home_help_arrest"
            className="btn btn-md btn-primary btn-full"
          >
            {urgent.call}
          </a>
          <p className="home-help-form__text">{urgent.fallback}</p>
        </>
      ) : null}

      <form className="hero-lead-form" onSubmit={onSubmit} noValidate>
        <div className="home-help-form__pair">
          <div className="hero-lead-form__field">
            <label htmlFor="home-help-name">{copy.name}</label>
            <input
              ref={nameRef}
              id="home-help-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`hero-lead-form__control${errors.name ? ' hero-lead-form__control--error' : ''}`}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'home-help-name-error' : undefined}
            />
            {errors.name ? (
              <p id="home-help-name-error" className="hero-lead-form__error" role="alert">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="hero-lead-form__field">
            <label htmlFor="home-help-phone">{copy.phone}</label>
            <input
              ref={phoneRef}
              id="home-help-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={`hero-lead-form__control${errors.phone ? ' hero-lead-form__control--error' : ''}`}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'home-help-phone-error' : undefined}
            />
            {errors.phone ? (
              <p id="home-help-phone-error" className="hero-lead-form__error" role="alert">
                {errors.phone}
              </p>
            ) : null}
          </div>

        </div>

        <div className="hero-lead-form__field">
          <label htmlFor="home-help-details">{isOther ? copy.detailsOther : copy.details}</label>
          <textarea
            ref={detailsRef}
            id="home-help-details"
            name="details"
            rows={3}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            className={`hero-lead-form__control home-help-form__details${errors.details ? ' hero-lead-form__control--error' : ''}`}
            aria-invalid={errors.details ? true : undefined}
            aria-describedby={errors.details ? 'home-help-details-error' : undefined}
          />
          {errors.details ? (
            <p id="home-help-details-error" className="hero-lead-form__error" role="alert">
              {errors.details}
            </p>
          ) : null}
        </div>

        {showCaptcha ? (
          <div className="hero-lead-form__captcha">
            <HCaptcha
              ref={captchaRef}
              sitekey={HCAPTCHA_SITEKEY}
              reCaptchaCompat={false}
              onVerify={(token) => void send(token)}
            />
          </div>
        ) : null}

        <button
          type="submit"
          className={`btn btn-md ${isUrgent ? 'btn-secondary' : 'btn-primary'} btn-full${status === 'sending' ? ' is-sending' : ''}`}
          disabled={status === 'sending'}
          aria-busy={status === 'sending'}
        >
          {status === 'sending' ? (
            <>
              <span className="hero-lead-form__spinner" aria-hidden="true" />
              {copy.sending}
            </>
          ) : (
            copy.submit
          )}
        </button>

        {status === 'failed' ? (
          <p className="hero-lead-form__error" role="alert">
            {errorCopy.failed}
            <CallLink location="home_help_failed" />.
          </p>
        ) : null}
        {!isUrgent ? (
          <p className="home-help-form__text">
            {copy.urgentNote}
            <CallLink location="home_help_note" />.
          </p>
        ) : null}
      </form>
    </div>
  )
}
