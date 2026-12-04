import { siteData } from '../../data/siteData.js'
import ScrollReveal from '../ui/ScrollReveal'

export default function ClosingCTA() {
  const copy = siteData.sections.closingCta

  return (
    <section
      aria-label="Call to action"
      className="relative overflow-hidden border-t border-white/[0.06] py-20"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <ScrollReveal>
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45">
            {copy.eyebrow}
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-4xl">
            {copy.titlePre}
            <span className="font-serif italic font-normal text-shine">{copy.emphasis}</span>
            {copy.titlePost}
          </h2>
          <a
            href={`mailto:${siteData.email}`}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white/80 transition hover:border-accent/50 hover:bg-accent/10 hover:text-white"
          >
            {copy.buttonLabel}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
