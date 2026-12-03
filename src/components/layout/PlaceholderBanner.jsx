import { useState } from 'react'
import { siteData } from '../../data/siteData'

export default function PlaceholderBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (import.meta.env.PROD || siteData.status !== 'placeholder' || dismissed) {
    return null
  }

  return (
    <div
      role="alert"
      aria-label="Placeholder content warning"
      data-placeholder-banner
      className="fixed inset-x-0 top-0 z-50 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-amber-600/50 bg-amber-400 px-4 py-2 text-center text-xs font-medium text-ink shadow-lg sm:text-sm"
    >
      <span>
        ⚠ PLACEHOLDER CONTENT — Not for production. Replace data in src/data/ before deploying.
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss placeholder warning"
        className="rounded-full border border-ink/30 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink transition hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
      >
        Dismiss
      </button>
    </div>
  )
}
