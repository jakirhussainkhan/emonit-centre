import { socialIcons } from './socialIcons'

function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function PhotoBlock({ member, initials, hasSocial }) {
  const LinkedInIcon = socialIcons.linkedin
  const MailIcon = socialIcons.mail

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
      {member.photo ? (
        <img
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
          decoding="async"
          className="team-img aspect-[4/5] w-full scale-[1.01] object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="team-img aspect-[4/5] w-full flex items-center justify-center bg-gradient-to-br from-accent/20 via-panel to-neon/10 transition duration-700 ease-out group-hover:scale-[1.06]"
        >
          <span className="font-display text-4xl font-semibold tracking-tight text-white/40">
            {initials}
          </span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80"></div>

      {hasSocial && (
        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center gap-2 opacity-0 transition duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          {member.linkedin && (
            <a
              href={member.linkedin}
              aria-label={`${member.name} on LinkedIn`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/40 text-white/80 backdrop-blur transition hover:border-accent/60 hover:text-white"
            >
              <LinkedInIcon />
            </a>
          )}
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.name}`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/40 text-white/80 backdrop-blur transition hover:border-accent/60 hover:text-white"
            >
              <MailIcon />
            </a>
          )}
        </div>
      )}
    </div>
  )
}

function ContentBlock({ member, visibleSkills, headingClass }) {
  return (
    <>
      <h3 className={headingClass}>{member.name}</h3>
      <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-soft/80">
        {member.role}
      </p>
      {visibleSkills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {visibleSkills.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-white/60"
            >
              {s}
            </span>
          ))}
        </div>
      )}
      <p className="mt-2.5 text-[13px] leading-relaxed text-white/70">{member.bio}</p>
    </>
  )
}

export default function TeamCard({ member, featured = false }) {
  const initials = getInitials(member.name)
  const hasSocial = Boolean(member.linkedin || member.email)
  const visibleSkills = member.skills.slice(0, 3)

  if (featured) {
    return (
      <article className="group grid gap-6 sm:gap-8 sm:grid-cols-[minmax(0,280px)_1fr] sm:items-start">
        <PhotoBlock member={member} initials={initials} hasSocial={hasSocial} />
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
            Leadership
          </p>
          <ContentBlock
            member={member}
            visibleSkills={visibleSkills}
            headingClass="mt-3 font-display text-[15px] font-medium tracking-tight text-white"
          />
        </div>
      </article>
    )
  }

  return (
    <article className="group">
      <PhotoBlock member={member} initials={initials} hasSocial={hasSocial} />
      <ContentBlock
        member={member}
        visibleSkills={visibleSkills}
        headingClass="mt-5 font-display text-[15px] font-medium tracking-tight text-white"
      />
    </article>
  )
}
