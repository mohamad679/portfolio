'use client'

import { motion } from 'framer-motion'
import { usePrefersReducedMotion, VIEWPORT } from '@/lib/animations'

interface SectionLabelProps {
  label: string
}

export default function SectionLabel({ label }: SectionLabelProps) {
  const prefersReduced = usePrefersReducedMotion()

  const lineVariants = {
    hidden: { width: 0 },
    visible: {
      width: 32, // w-8 is 2rem = 32px
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, x: -8 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: 'easeOut' as const },
    },
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 },
    },
  }

  if (prefersReduced) {
    return (
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
        <span className="w-8 h-[1px] bg-violet-400"></span>
        {label}
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3"
    >
      <motion.span
        variants={lineVariants}
        className="h-[1px] bg-violet-400 block"
      />
      <motion.span variants={textVariants}>
        {label}
      </motion.span>
    </motion.div>
  )
}
