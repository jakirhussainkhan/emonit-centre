import { navigationData } from '../../data/navigationData'
import { siteData } from '../../data/siteData'

export default function Footer() {
  const [firstWord, ...restWords] = siteData.name.split(' ')
  const rest = restWords.join(' ')

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-black/20">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" aria-label={`${siteData.name} — home`} className="group flex items-center gap-3">
            <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-[#9C8DFF] to-[#4DE1FF] shadow-[0_8px_24px_-8px_rgba(124,109,255,.8)] transition-transform duration-500 group-hover:rotate-6">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#05050A]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="7.5" opacity=".35" />
                <path d="M12 12 18.5 6.5" />
                <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight text-white">
              {firstWord}
              {rest && (
                <>
                  {' '}
                  <span className="font-light text-white/50">{rest}</span>
                </>
              )}
            </span>
          </a>

          <nav className="flex flex-wrap items-center gap-6" aria-label="Footer">
            {navigationData.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-[12px] text-white/50 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-[12px] text-white/50">
            © {new Date().getFullYear()} {siteData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
