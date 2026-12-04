import { useEffect, useRef, useState } from 'react'
import { siteData } from '../../data/siteData.js'
import { submitContactForm } from '../../lib/submitContactForm.js'

const labelClass =
  'mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-white/50'

export default function ContactForm() {
  const copy = siteData.sections.contact.form
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [successVisible, setSuccessVisible] = useState(false)
  const formRef = useRef(null)

  useEffect(() => {
    if (status !== 'success' || !successVisible) return undefined

    const timer = setTimeout(() => setSuccessVisible(false), 6000)
    return () => clearTimeout(timer)
  }, [status, successVisible])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!formRef.current) return

    if (!formRef.current.checkValidity()) {
      formRef.current.reportValidity()
      return
    }

    const payload = Object.fromEntries(new FormData(formRef.current).entries())
    setStatus('submitting')
    setErrorMessage('')
    setSuccessVisible(false)

    const result = await submitContactForm(payload)

    if (result.success) {
      formRef.current.reset()
      setStatus('success')
      setSuccessVisible(true)
    } else {
      setStatus('error')
      setErrorMessage(result.message)
    }
  }

  return (
    <div className="glow-border relative rounded-3xl bg-white/[0.03] p-6 backdrop-blur-2xl sm:p-9">
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-medium tracking-tight text-white">
            {copy.title}
          </h3>
          <p className="mt-1 text-[13px] text-white/45">{copy.subtitle}</p>
        </div>
        {copy.slaBadge && (
          <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-white/50 sm:block">
            {copy.slaBadge}
          </span>
        )}
      </div>

      <form
        ref={formRef}
        id="contact-form"
        onSubmit={handleSubmit}
        className="space-y-4"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              className="field"
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="company" className={labelClass}>
              Company{' '}
              <span className="normal-case tracking-normal text-white/35">
                (optional)
              </span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company name"
              className="field"
            />
          </div>
          <div>
            <label htmlFor="budget" className={labelClass}>
              Budget
            </label>
            <select id="budget" name="budget" className="field">
              {copy.budgetOptions.map((option) => (
                <option key={option.value || 'placeholder'} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Project details
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="What are you building, and what does success look like?"
            className="field resize-none"
          ></textarea>
        </div>

        <input
          type="text"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="relative z-10">
            {status === 'submitting' ? 'Sending…' : copy.submitLabel}
          </span>
          {status === 'submitting' ? (
            <svg
              className="relative z-10 h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : (
            <svg
              className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>

        <div role="status" aria-live="polite" className="min-h-[1.25rem]">
          {status === 'success' && successVisible && (
            <p className="text-center text-[12px] text-emerald-300">
              {copy.successMessage}
            </p>
          )}
          {status === 'error' && (
            <p className="text-center text-[12px] text-rose-300">
              {errorMessage}
            </p>
          )}
        </div>

        <p className="pt-1 text-center text-[11px] leading-relaxed text-white/35">
          {copy.privacyNote}
        </p>
      </form>

      <input
        type="hidden"
        name="subject"
        value={copy.subject}
        form="contact-form"
      />
    </div>
  )
}
