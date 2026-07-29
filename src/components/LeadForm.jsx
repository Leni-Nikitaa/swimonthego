import { useState } from 'react'
import { form as copy, WHATSAPP_URL } from '../content.js'
import { Button, ButtonLink, WhatsAppIcon } from './ui.jsx'

// 1. Paste your Google Apps Script web app URL here.
//    Setup steps are in the README.
const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbww2HaF5aI9P6tnvUX6QeVFYxkCDeQ_S-OfJL6icawWT9HlxmCUU7a-C791YWR4h-j8/exec'

async function submitLead(form) {
  await fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      name: form.name,
      email: form.email,
      phone: form.phone,
      comments: form.comments,
      source: window.location.href,
    }),
  })
}

const empty = { name: '', email: '', phone: '', comments: '' }

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please tell us your name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please check your email. It does not look right.'
  }

  const digits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (digits.length !== 10) {
    errors.phone = 'Please enter a 10 digit mobile number.'
  }

  return errors
}

export default function LeadForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: undefined }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setStatus('sending')
    try {
      if (SCRIPT_URL === 'PASTE_YOUR_APPS_SCRIPT_URL_HERE') {
        throw new Error('SCRIPT_URL is not set yet. See the README.')
      }
      await submitLead({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.replace(/\D/g, ''),
        comments: values.comments.trim(),
      })
      // no-cors means we cannot read the response, so a completed
      // request is treated as a success.
      setStatus('done')
    } catch (err) {
      console.error('Lead submit failed', err)
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-3xl border-2 border-deep bg-card p-7 shadow-[8px_8px_0_0_var(--color-teal)] sm:p-9">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-deep bg-sky">
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-deep" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12.5 9.5 18 20 6.5" />
          </svg>
        </div>
        <p className="mt-6 text-lg leading-relaxed text-ink">{copy.thankYou}</p>
        <ButtonLink
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="dark"
          className="mt-7 w-full"
        >
          <WhatsAppIcon />
          {copy.thankYouButton}
        </ButtonLink>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border-2 border-deep bg-card p-6 shadow-[8px_8px_0_0_var(--color-teal)] sm:p-8">
      <h2 className="text-2xl font-extrabold text-deep sm:text-[1.75rem]">
        {copy.heading}
      </h2>
      <p className="mt-2 text-[17px] text-muted">{copy.line}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <Field
          id="name"
          label={copy.labels.name}
          placeholder={copy.placeholders.name}
          value={values.name}
          error={errors.name}
          onChange={(v) => update('name', v)}
          autoComplete="name"
        />
        <Field
          id="email"
          type="email"
          label={copy.labels.email}
          placeholder={copy.placeholders.email}
          value={values.email}
          error={errors.email}
          onChange={(v) => update('email', v)}
          autoComplete="email"
          inputMode="email"
        />
        <Field
          id="phone"
          type="tel"
          label={copy.labels.phone}
          placeholder={copy.placeholders.phone}
          value={values.phone}
          error={errors.phone}
          onChange={(v) => update('phone', v)}
          autoComplete="tel"
          inputMode="numeric"
          maxLength={14}
        />
        <Field
          id="comments"
          textarea
          label={copy.labels.comments}
          placeholder={copy.placeholders.comments}
          value={values.comments}
          error={errors.comments}
          onChange={(v) => update('comments', v)}
        />

        <Button type="submit" disabled={status === 'sending'} className="w-full disabled:cursor-wait disabled:opacity-80">
          {status === 'sending' ? (
            <>
              <Spinner />
              Sending
            </>
          ) : (
            copy.button
          )}
        </Button>

        {status === 'error' && (
          <p role="alert" className="rounded-2xl border-2 border-deep bg-sun/25 px-4 py-3 text-[15px] text-ink">
            Something went wrong and we could not send your details. Please
            message Nicky on{' '}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-deep underline underline-offset-4"
            >
              WhatsApp
            </a>{' '}
            instead and she will reply to you.
          </p>
        )}

        <p className="text-center text-[15px] text-muted">{copy.note}</p>
      </form>
    </div>
  )
}

function Field({ id, label, error, textarea, onChange, ...rest }) {
  const shell =
    'w-full rounded-2xl border-2 bg-white px-4 py-3 text-[17px] text-ink placeholder:text-muted/60 transition-colors focus:border-teal focus:outline-none'
  const border = error ? 'border-sun' : 'border-line'

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-bold text-deep">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={3}
          className={`${shell} ${border} resize-y`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />
      ) : (
        <input
          id={id}
          className={`${shell} ${border}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[15px] font-medium text-tealdark">
          {error}
        </p>
      )}
    </div>
  )
}

function Spinner() {
  return (
    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
