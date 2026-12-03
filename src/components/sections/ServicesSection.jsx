import { siteData } from '../../data/siteData.js'
import { servicesData } from '../../data/servicesData.js'
import ScrollReveal from '../ui/ScrollReveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceCard from '../ui/ServiceCard'

export default function ServicesSection() {
  const copy = siteData.sections.services

  return (
    <section id="services" className="relative scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading {...copy} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 80}>
              <ServiceCard service={service} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
