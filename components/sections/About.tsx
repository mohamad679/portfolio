'use client'

import { motion } from 'framer-motion'
import { experience, education } from '@/data/projects'
import { TimelineItem } from '@/types'
import {
  slideLeft,
  slideRight,
  stagger,
  VIEWPORT,
  usePrefersReducedMotion
} from '@/lib/animations'

function TimelineList({
  title,
  items,
  type
}: {
  title: string
  items: TimelineItem[]
  type: 'left' | 'right'
}) {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced
  const cardVariants = type === 'left' ? slideLeft : slideRight

  const dotVariants = {
    hidden:  { scale: 0 },
    visible: { scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const, delay: 0.1 } }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-white flex items-center gap-2.5 mb-6">
        <span className="w-1.5 h-5 bg-gradient-to-b from-violet-400 to-indigo-500 rounded-full" />
        {title}
      </h3>
      <motion.div
        variants={isAnimated ? stagger(0.15) : undefined}
        initial={isAnimated ? "hidden" : "visible"}
        whileInView={isAnimated ? "visible" : "visible"}
        viewport={VIEWPORT}
        className="relative border-l border-white/[0.08] ml-2.5 space-y-6"
      >
        {items.map((item, index) => {
          const isActive = item.active
          return (
            <motion.div
              key={index}
              variants={isAnimated ? cardVariants : undefined}
              className="relative pl-6 group"
            >
              {/* Timeline Dot */}
              <motion.div
                variants={isAnimated ? dotVariants : undefined}
                className={`absolute left-0 top-6 -translate-x-1/2 w-3 h-3 rounded-full transition-all duration-300 z-10 ${
                  isActive
                    ? 'bg-violet-400 border-[3px] border-[#050505] scale-110 shadow-lg shadow-violet-500/20'
                    : 'bg-[#050505] border-2 border-slate-600 group-hover:border-violet-400'
                }`}
              />

              {/* Card */}
              <div
                className={`bg-white/[0.03] border backdrop-blur-sm rounded-2xl p-5 hover:bg-white/[0.05] transition-all duration-300 ${
                  isActive
                    ? 'border-white/[0.08] border-l-4 border-l-violet-400'
                    : 'border-white/[0.08]'
                }`}
              >
                <span className="text-xs text-slate-400 font-semibold tracking-wide">{item.year}</span>
                <h4 className="text-sm font-bold text-white mt-1">{item.title}</h4>
                <p className="text-xs text-violet-400 font-semibold mt-0.5">{item.subtitle}</p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 font-light">{item.description}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Experience + Education timeline only */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <TimelineList title="Experience" items={experience} type="left" />
          <TimelineList title="Education"  items={education}  type="right" />
        </div>
      </div>
    </section>
  )
}
