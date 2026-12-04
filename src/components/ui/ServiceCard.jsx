import { serviceIcons } from './icons'

export default function ServiceCard({ service }) {
  const Icon = serviceIcons[service.icon] ?? serviceIcons.layers

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <article
      onPointerMove={handleSpotlight}
      className="spot group relative flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-white/15"
    >
      <div className="flex items-start justify-between">
        <span className="icon-box">
          <Icon />
        </span>
        <span className="font-display text-xs tracking-[0.2em] text-white/50">
          {service.order}
        </span>
      </div>
      <h3 className="mt-7 font-display text-[17px] font-medium tracking-tight text-white">
        {service.title}
      </h3>
      <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/70">
        {service.description}
      </p>
    </article>
  )
}
