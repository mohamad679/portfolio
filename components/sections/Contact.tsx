'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { siteConfig } from '@/data/site'
import { fadeUp, stagger, VIEWPORT, usePrefersReducedMotion } from '@/lib/animations'

export default function Contact() {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  return (
    <section id="contact" className="py-20 px-6 relative z-10">
      <div className="container mx-auto max-w-2xl text-center">
        {/* Section Label */}
        <SectionLabel label="CONTACT" />

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-12">
          Let&apos;s Build Something
        </h2>

        {/* Content */}
        <motion.div
          variants={isAnimated ? stagger(0.15) : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="flex flex-col items-center space-y-12"
        >
          {/* Info */}
          <motion.div variants={isAnimated ? fadeUp : undefined} className="space-y-6 w-full">
            <h3 className="text-lg font-bold text-slate-100">
              Currently open to:
            </h3>
            <ul className="space-y-4 inline-block text-left">
              {[
                'Research collaborations',
                'Full-time AI/ML Engineering roles',
                'PhD program opportunities',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-slate-300 text-sm md:text-base font-light">
                  <span className="w-2 h-2 rounded-full bg-violet-400 shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            variants={isAnimated ? fadeUp : undefined}
            className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 w-full"
          >
            <div className="flex items-center gap-4 text-slate-300">
              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-violet-400">
                <Mail className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Email</div>
                <a href={`mailto:${siteConfig.email}`} className="text-base font-medium hover:text-violet-400 transition-colors">
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-violet-400">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Location</div>
                <span className="text-base font-medium">Turin, Italy</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
