'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface CountUpProps {
  end: number
  suffix?: string
  decimals?: number
  duration?: number
}

export function CountUp({
  end,
  suffix = '',
  decimals = 0,
  duration = 2200,
}: CountUpProps) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasRun = useRef(false)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!isInView || hasRun.current) return
    hasRun.current = true

    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      // easeOutExpo
      const eased =
        progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = eased * end

      setValue(parseFloat(current.toFixed(decimals)))

      if (progress < 1) requestAnimationFrame(tick)
      else setValue(end)
    }

    requestAnimationFrame(tick)
  }, [isInView, end, duration, decimals])

  return (
    <span ref={ref}>
      {decimals > 0 ? value.toFixed(decimals) : Math.floor(value)}
      {suffix}
    </span>
  )
}
