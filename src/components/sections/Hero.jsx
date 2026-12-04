import { siteData } from '../../data/siteData.js'
import ScrollReveal from '../ui/ScrollReveal'
import StatsBar from '../ui/StatsBar'

export default function Hero() {
  const { hero } = siteData

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div
        className="pointer-events-none absolute left-1/2 top-24 -z-10 hidden h-[720px] w-[720px] -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-white/[0.05]"></div>
        <div className="absolute inset-[90px] rounded-full border border-white/[0.04]"></div>
        <div className="absolute inset-0 animate-spin-slow rounded-full">
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon shadow-[0_0_18px_4px_rgba(77,225,255,.55)]"></span>
        </div>
        <div className="animate-spin-reverse absolute inset-[90px] rounded-full">
          <span className="absolute left-1/2 top-0 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft shadow-[0_0_16px_3px_rgba(124,109,255,.6)]"></span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <ScrollReveal delay={0}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55 backdrop-blur">
            {hero.badge.isLive && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
              </span>
            )}
            {hero.badge.label}
          </span>
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <h1 className="mx-auto mt-7 max-w-4xl font-display text-[clamp(2.6rem,6.6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-white">
            {hero.headline.prefix}
            <span className="font-serif italic font-normal tracking-[-0.01em] text-shine">
              {hero.headline.emphasis}
            </span>
            {hero.headline.suffix}
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={180}>
          <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-lg">
            {hero.subhead}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={250}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#contact"
              className="btn-primary group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-sm font-semibold sm:w-auto"
            >
              <span className="relative z-10">{hero.primaryCta}</span>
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
            </a>
            <a
              href="#team"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-8 py-3.5 text-sm font-medium text-white/80 transition hover:border-white/25 hover:bg-white/[0.05] hover:text-white sm:w-auto"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={320}>
          <p className="mx-auto mt-5 max-w-xs text-[10px] uppercase leading-relaxed tracking-[0.14em] text-white/60 sm:max-w-none sm:text-[11px] sm:tracking-[0.18em]">
            {hero.microCopy}
          </p>
        </ScrollReveal>
      </div>

      <div className="mx-auto mt-16 max-w-3xl px-6 sm:mt-20">
        <ScrollReveal>
          <StatsBar />
        </ScrollReveal>
      </div>
    </section>
  )
}
