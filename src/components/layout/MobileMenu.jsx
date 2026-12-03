import { navigationData } from '../../data/navigationData'

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <div
      id="mobile-menu"
      role="region"
      aria-label="Mobile navigation"
      className={`mobile-menu md:hidden ${isOpen ? 'open' : ''}`}
    >
      <div>
        <div className="mt-2 rounded-2xl border border-white/10 bg-[#08080f]/95 p-2 backdrop-blur-xl">
          {navigationData.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={onClose}
              className="block rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={onClose}
            className="mt-1 block rounded-xl bg-gradient-to-r from-[#8B7CFF] to-[#4DE1FF] px-4 py-3 text-center text-sm font-semibold text-ink"
          >
            Get in touch
          </a>
        </div>
      </div>
    </div>
  )
}
