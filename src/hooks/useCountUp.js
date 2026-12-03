import { useEffect, useRef, useState } from 'react'

export default function useCountUp(target, duration = 1500) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (typeof target !== 'number' || !Number.isFinite(target) || target <= 0) {
      return
    }

    const el = ref.current
    if (!el) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setValue(target)
      return
    }

    let rafId = 0
    let started = false

    const run = () => {
      const start = performance.now()

      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)

        if (progress >= 1) {
          setValue(target)
          return
        }

        setValue(Math.round(target * eased))
        rafId = requestAnimationFrame(frame)
      }

      rafId = requestAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true
            observer.unobserve(entry.target)
            run()
          }
        }
      },
      { threshold: 0.6 },
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [target, duration])

  return { ref, value }
}
