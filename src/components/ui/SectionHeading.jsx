import ScrollReveal from './ScrollReveal'

export default function SectionHeading({
  eyebrow,
  titlePre,
  emphasis,
  titlePost,
  description,
}) {
  return (
    <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
      <ScrollReveal className="max-w-2xl">
        <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-white/45">
          <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent"></span>
          {eyebrow}
        </p>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
          {titlePre}
          <span className="font-serif italic font-normal text-shine">{emphasis}</span>
          <span className="font-serif text-white/80">{titlePost}</span>
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={90} className="max-w-sm">
        <p className="text-sm leading-relaxed text-white/50">{description}</p>
      </ScrollReveal>
    </div>
  )
}
