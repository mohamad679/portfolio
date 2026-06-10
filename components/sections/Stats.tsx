'use client'

import { motion } from 'framer-motion'
import { CountUp } from '@/components/ui/CountUp'
import { fadeUp, stagger, VIEWPORT } from '@/lib/animations'

const stats = [
  { end: 5,  suffix: '+',   decimals: 0, label: 'Years Experience' },
  { end: 6,  suffix: '+',   decimals: 0, label: 'Projects Delivered' },
  { end: 2,  suffix: '',    decimals: 0, label: 'Universities' },
  { end: 60, suffix: 'K+',  decimals: 0, label: 'Lines of Code' },
]

export default function Stats() {
  return (
    <section id="stats" className="py-20 px-6">
      <motion.div
        className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="bg-white/[0.03] border border-white/[0.08]
                       rounded-2xl px-6 py-8 text-center
                       hover:border-violet-400/30 transition-colors duration-300"
          >
            <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r
                          from-violet-400 to-indigo-400 bg-clip-text
                          text-transparent tabular-nums">
              <CountUp
                end={stat.end}
                suffix={stat.suffix}
                decimals={stat.decimals}
                duration={2200}
              />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
