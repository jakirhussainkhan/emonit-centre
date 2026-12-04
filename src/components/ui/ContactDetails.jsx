import { siteData } from '../../data/siteData.js'
import { socialIcons } from './socialIcons.js'

const socialOrder = ['twitter', 'linkedin', 'github']

function renderSocialIcon(key) {
  if (key === 'linkedin') {
    return socialIcons.linkedin()
  }

  if (key === 'twitter') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M17.6 3h3.2l-7 8 8.2 10h-6.4l-5-6.1L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.5 5.6L17.6 3Zm-1.1 16h1.8L7.6 4.8H5.7L16.5 19Z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12 10 10 0 0 0 12 2Z" />
    </svg>
  )
}

export default function ContactDetails({ copy }) {
  const { name, email, phone, address, social } = siteData

  return (
    <div>
      <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-white/45">
        <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent"></span>
        {copy.eyebrow}
      </p>
      <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
        {copy.titlePre}
        <span className="font-serif italic font-normal text-shine">
          {copy.emphasis}
        </span>
        <span className="font-serif text-white/80">{copy.titlePost}</span>
      </h2>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-white/50 sm:text-[15px]">
        {copy.description}
      </p>

      <div className="mt-10 space-y-3">
        <a
          href={`mailto:${email}`}
          className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-accent/40 hover:bg-white/[0.04]"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-accent/10 text-accent-soft transition group-hover:text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block text-[9px] font-medium uppercase tracking-[0.22em] text-white/45">
              Email
            </span>
            <span className="mt-0.5 block truncate text-sm text-white/85 transition group-hover:text-white">
              {email}
            </span>
          </span>
          <svg
            viewBox="0 0 24 24"
            className="ml-auto h-4 w-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:text-accent-soft"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>

        <a
          href={`tel:${phone.replace(/\s+/g, '')}`}
          className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-accent/40 hover:bg-white/[0.04]"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-accent/10 text-accent-soft transition group-hover:text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block text-[9px] font-medium uppercase tracking-[0.22em] text-white/45">
              Phone
            </span>
            <span className="mt-0.5 block truncate text-sm text-white/85 transition group-hover:text-white">
              {phone}
            </span>
          </span>
          <svg
            viewBox="0 0 24 24"
            className="ml-auto h-4 w-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:text-accent-soft"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>

        <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-accent/10 text-accent-soft">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block text-[9px] font-medium uppercase tracking-[0.22em] text-white/45">
              Studio
            </span>
            <span className="mt-0.5 block truncate text-sm text-white/85">
              {address}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-2">
        {socialOrder
          .filter((key) => social[key])
          .map((key) => (
            <a
              key={key}
              href={social[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on ${key}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/55 transition hover:border-accent/50 hover:text-white"
            >
              {renderSocialIcon(key)}
            </a>
          ))}
      </div>
    </div>
  )
}
