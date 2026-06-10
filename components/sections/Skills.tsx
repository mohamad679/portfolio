'use client'

import { motion } from 'framer-motion'
import { skills } from '@/data/projects'
import { Brain, Code, Server, Layout, Terminal, Database } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { stagger, VIEWPORT, usePrefersReducedMotion } from '@/lib/animations'

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  brain: Brain,
  database: Database,
  code: Code,
  server: Server,
  layout: Layout,
  tool: Terminal,
}

export default function Skills() {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
        staggerChildren: 0.04,
        delayChildren: 0.2
      }
    }
  }

  const badgeVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' as const }
    }
  }

  return (
    <section id="skills" className="py-20 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Label */}
        <SectionLabel label="SKILLS" />

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-12">
          Technical Stack
        </h2>

        {/* Skill Cards Grid */}
        <motion.div
          variants={isAnimated ? stagger(0.1) : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon] || Code
            return (
              <motion.div
                key={skill.category}
                variants={isAnimated ? cardVariants : undefined}
                className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 hover:border-violet-500/30 transition-all duration-300 flex flex-col gap-4"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-100">{skill.category}</h3>
                </div>

                {/* Badges Flexbox */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={isAnimated ? badgeVariants : undefined}
                      className="text-xs bg-white/[0.05] border border-white/[0.08] text-slate-300 rounded-full px-3 py-1 hover:border-violet-400/50 transition-all duration-300 cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
