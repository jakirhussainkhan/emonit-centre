import { siteData } from '../../data/siteData.js'
import { teamData } from '../../data/teamData.js'
import ScrollReveal from '../ui/ScrollReveal'
import SectionHeading from '../ui/SectionHeading'
import TeamCard from '../ui/TeamCard'

export default function TeamSection() {
  const copy = siteData.sections.team
  const leader = teamData.find((m) => m.isLeader)
  const rest = teamData.filter((m) => !m.isLeader)

  return (
    <section
      id="team"
      className="relative scroll-mt-28 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow={copy.eyebrow}
          titlePre={copy.titlePre}
          emphasis={copy.emphasis}
          titlePost={copy.titlePost}
          description={copy.description}
        />

        {leader && (
          <div className="mt-14">
            <ScrollReveal>
              <TeamCard member={leader} featured />
            </ScrollReveal>
          </div>
        )}

        <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((member, i) => (
            <ScrollReveal key={member.id} delay={i * 60}>
              <TeamCard member={member} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
