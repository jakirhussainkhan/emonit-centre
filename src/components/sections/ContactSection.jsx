import { siteData } from '../../data/siteData.js'
import ContactDetails from '../ui/ContactDetails'
import ContactForm from '../ui/ContactForm'
import ScrollReveal from '../ui/ScrollReveal'

export default function ContactSection() {
  const copy = siteData.sections.contact

  return (
    <section
      id="contact"
      className="relative scroll-mt-28 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <ScrollReveal className="min-w-0">
            <ContactDetails copy={copy} />
          </ScrollReveal>
          <ScrollReveal delay={120} className="min-w-0">
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
