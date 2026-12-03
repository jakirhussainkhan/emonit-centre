import useCursorGlow from '../../hooks/useCursorGlow'

export default function AmbientBackground() {
  const glowRef = useCursorGlow()

  return (
    <>
      <div className="aurora pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className="gridlines pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div
        ref={glowRef}
        className="cursor-glow pointer-events-none fixed left-0 top-0 z-0 h-[540px] w-[540px] rounded-full"
        aria-hidden="true"
      />
      <div className="noise pointer-events-none fixed inset-0 z-[80]" aria-hidden="true" />
    </>
  )
}
