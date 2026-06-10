'use client'

import { motion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useInView } from 'framer-motion'
import { fadeUp, stagger, VIEWPORT, usePrefersReducedMotion } from '@/lib/animations'

function Counter({ value, duration = 2000 }: { value: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const prefersReduced = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReduced) return

    const match = value.match(/^([\d.]+)(.*)$/)
    if (!match) return

    const target = parseFloat(match[1])
    if (!isInView) return

    let startTime: number | null = null
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
    let animationFrameId: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(easeOutCubic(progress) * target)
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    animationFrameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrameId)
  }, [isInView, value, duration, prefersReduced])

  if (prefersReduced) return <span ref={ref}>{value}</span>

  const match = value.match(/^([\d.]+)(.*)$/)
  const suffix = match ? match[2] : ''
  const hasDecimal = match ? match[1].includes('.') : false

  return (
    <span ref={ref}>
      {hasDecimal ? count.toFixed(1) : Math.floor(count).toString()}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  const statsData = [
    { value: '5+',   label: 'Years Experience'  },
    { value: '3',    label: 'Flagship Projects'  },
    { value: '8.4',  label: 'Top Audit Score'    },
    { value: '65K+', label: 'Lines of Code'      },
  ]

  return (
    <section id="stats" className="py-14 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          variants={isAnimated ? stagger(0.12) : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={isAnimated ? fadeUp : undefined}
              className="bg-white/[0.04] border border-white/[0.10] backdrop-blur-sm rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-violet-500/30 hover:bg-white/[0.06] transition-all duration-300"
            >
              <span className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-br from-violet-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent mb-3">
                <Counter value={stat.value} />
              </span>
              <span className="text-slate-300 text-xs md:text-sm font-semibold uppercase tracking-widest">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
