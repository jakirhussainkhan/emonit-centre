import { useEffect, useRef } from 'react'

export default function useCursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let rafId = 0
    let active = false

    const tick = () => {
      currentX += (targetX - currentX) * 0.12
      currentY += (targetY - currentY) * 0.12
      el.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const onPointerMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY

      if (!active) {
        active = true
        currentX = targetX
        currentY = targetY
        el.style.opacity = '1'
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      if (rafId) cancelAnimationFrame(rafId)
      el.style.transform = ''
      el.style.opacity = ''
    }
  }, [])

  return ref
}
