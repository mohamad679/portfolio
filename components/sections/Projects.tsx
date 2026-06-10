'use client'

import { motion } from 'framer-motion'
import { projects } from '@/data/projects'
import Link from 'next/link'
import SectionLabel from '@/components/ui/SectionLabel'
import { fadeUp, scaleIn, stagger, VIEWPORT, usePrefersReducedMotion } from '@/lib/animations'

export default function Projects() {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  const getTagStyles = (tag: string) => {
    switch (tag) {
      case 'Architecture':
        return 'bg-blue-500/10 border border-blue-500/20 text-blue-400'
      case 'Infrastructure':
        return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
      case 'Research':
        return 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
      default:
        return 'bg-slate-500/10 border border-slate-500/20 text-slate-400'
    }
  }

  const parseScore = (score: string) => {
    const value = parseFloat(score)
    return isNaN(value) ? 0 : value
  }

  const hoverConfig = isAnimated
    ? {
        y: -8,
        borderColor: 'rgba(167, 139, 250, 0.4)', // border-violet-400/40
        boxShadow: '0 25px 50px rgba(167, 139, 250, 0.15)',
      }
    : undefined

  return (
    <section id="projects" className="py-20 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Label */}
        <SectionLabel label="PROJECTS" />

        {/* Section Title */}
        <motion.h2
          variants={isAnimated ? fadeUp : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-12"
        >
          Flagship Systems
        </motion.h2>

        {/* Projects Grid */}
        <motion.div
          variants={isAnimated ? stagger(0.2) : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => {
            const tagClass = getTagStyles(project.tag)
            const scoreNum = parseScore(project.score)
            const isHighScore = scoreNum >= 8.0
            const scoreClass = isHighScore
              ? 'bg-emerald-500/5 border border-emerald-500/15 text-emerald-400'
              : 'bg-amber-500/5 border border-amber-500/15 text-amber-400'

            const visibleStack = project.stack.slice(0, 5)
            const remainingCount = project.stack.length - 5

            return (
              <motion.div
                key={project.id}
                variants={isAnimated ? scaleIn : undefined}
                whileHover={hoverConfig}
                className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 flex flex-col justify-between gap-6 transition-all duration-300 group"
              >
                {/* Top Row: Badges */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] uppercase font-bold tracking-wider rounded-full px-2.5 py-1 ${tagClass}`}>
                    {project.tag}
                  </span>
                  <span className={`text-[10px] font-bold rounded-full px-2.5 py-1 ${scoreClass}`}>
                    Score: {project.score}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-violet-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed line-clamp-3 font-light">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Row */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {visibleStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] bg-white/[0.05] border border-white/[0.08] text-slate-300 rounded-full px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                  {remainingCount > 0 && (
                    <span className="text-[10px] bg-violet-500/10 border border-violet-500/20 text-violet-300 rounded-full px-2 py-0.5 font-medium">
                      +{remainingCount} more
                    </span>
                  )}
                </div>

                {/* Bottom Row: Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-center text-xs py-2.5 rounded-xl border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.02] text-slate-300 font-semibold transition-all duration-300"
                  >
                    Case Study →
                  </Link>
                  <Link
                    href={`/demos/${project.id}`}
                    className="text-center text-xs py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition-all duration-300 shadow-md shadow-violet-600/10"
                  >
                    Live Demo ↗
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
