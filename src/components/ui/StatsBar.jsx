import { statsData } from '../../data/statsData'
import useCountUp from '../../hooks/useCountUp'

function Stat({ stat }) {
  const { ref, value } = useCountUp(stat.value)

  return (
    <div className="px-2 text-center">
      <div className="font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl">
        <span ref={ref}>{value}</span>
        <span className="text-accent-soft">{stat.suffix}</span>
      </div>
      <div className="mt-1.5 text-[9px] uppercase tracking-[0.18em] text-white/60 sm:text-[10px]">
        {stat.label}
      </div>
    </div>
  )
}

export default function StatsBar() {
  return (
    <div className="glass grid grid-cols-3 divide-x divide-white/[0.07] rounded-2xl px-2 py-6 sm:py-7">
      {statsData.map((stat) => (
        <Stat key={stat.id} stat={stat} />
      ))}
    </div>
  )
}
