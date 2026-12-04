import { useEffect, useRef, useState } from 'react'
import { navigationData } from '../../data/navigationData'
import { siteData } from '../../data/siteData'
import useScrolled from '../../hooks/useScrolled'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const scrolled = useScrolled(16)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const [firstWord, ...restWords] = siteData.name.split(' ')
  const rest = restWords.join(' ')

  useEffect(() => {
    if (!isMobileOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false)
      }
    }

    const onPointerDown = (event) => {
      if (menuRef.current?.contains(event.target)) return
      if (toggleRef.current?.contains(event.target)) return
      setIsMobileOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [isMobileOpen])

  return (
    <header className="sticky inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`nav-inner mt-4 flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl sm:px-5 ${
            scrolled
              ? 'bg-[rgba(8,8,16,0.72)] border-white/10 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.95)]'
              : 'bg-white/[0.02] border-white/[0.06]'
          }`}
        >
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
                  <span className="font-light text-white/70">{rest}</span>
                </>
              )}
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {navigationData.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="nav-link text-[13px] font-medium text-white/60 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white transition hover:border-accent/50 hover:bg-accent/10 sm:inline-flex"
            >
              Let's talk
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
              onClick={() => setIsMobileOpen((open) => !open)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-white/80 md:hidden"
            >
              {isMobileOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div ref={menuRef}>
          <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
        </div>
      </div>
    </header>
  )
}
