'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Mail } from 'lucide-react'
import { usePrefersReducedMotion } from '@/lib/animations'
import { siteConfig } from '@/data/site'

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function HuggingFaceIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
      <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
    </svg>
  )
}

export default function Hero() {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  }

  const itemVariants = {
    hidden:   { opacity: 0, y: 32 },
    visible:  { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const } }
  }

  const photoVariants = {
    hidden:  { opacity: 0, scale: 0.88, x: 40 },
    visible: { opacity: 1, scale: 1,    x: 0,   transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const } }
  }

  return (
    /* No bg-[#050505] — fully transparent so the fixed NeuralCanvas shows through */
    <section id="hero" className="relative min-h-screen flex items-center px-6">

      {/* Content — sits above the fixed canvas (z-10) */}
      <div className="relative z-10 container mx-auto max-w-6xl pt-24 pb-16">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">

          {/* ── LEFT: Text block ── */}
          <motion.div
            variants={isAnimated ? containerVariants : undefined}
            initial={isAnimated ? "hidden" : "visible"}
            animate="visible"
            className="flex-1 flex flex-col gap-6 text-center md:text-left"
          >
            {/* Location pill */}
            <motion.span
              variants={isAnimated ? itemVariants : undefined}
              className="inline-flex self-center md:self-start items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-300 tracking-widest uppercase"
            >
              📍 Turin, Italy
            </motion.span>

            {/* Name */}
            <motion.h1
              variants={isAnimated ? itemVariants : undefined}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] bg-gradient-to-r from-violet-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent"
            >
              Mohammad<br />Asgari
            </motion.h1>

            {/* Title */}
            <motion.p
              variants={isAnimated ? itemVariants : undefined}
              className="text-lg md:text-xl font-semibold text-slate-200 tracking-wide"
            >
              Data Scientist &amp; AI Engineer
            </motion.p>

            {/* Bio */}
            <motion.p
              variants={isAnimated ? itemVariants : undefined}
              className="text-sm md:text-base text-slate-400 leading-relaxed max-w-xl font-light"
            >
              I specialize in bridging the gap between cutting-edge AI research and robust,
              production-grade systems engineering. With a focus on latency, model reliability,
              and system resilience — MSc student at Politecnico di Torino building systems
              that remain performant and auditable under real-world constraints.
            </motion.p>

            {/* Social icons */}
            <motion.div
              variants={isAnimated ? itemVariants : undefined}
              className="flex items-center gap-4 justify-center md:justify-start pt-2"
            >
              <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.10] hover:border-violet-400/50 text-slate-400 hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a href="https://huggingface.co/mohi679" target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.10] hover:border-violet-400/50 text-slate-400 hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="HuggingFace"
              >
                <HuggingFaceIcon className="h-5 w-5" />
              </a>
              {siteConfig.linkedinUrl && (
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.10] hover:border-violet-400/50 text-slate-400 hover:text-white hover:scale-110 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
              )}
              <a href={`mailto:${siteConfig.email}`}
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.10] hover:border-violet-400/50 text-slate-400 hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Profile photo — natural proportions, no cropping ── */}
          <motion.div
            variants={isAnimated ? photoVariants : undefined}
            initial={isAnimated ? "hidden" : "visible"}
            animate="visible"
            className="shrink-0 flex justify-center"
          >
            <div className="relative group">
              {/* Glow ring */}
              <div className="absolute -inset-3 bg-gradient-to-r from-violet-600 via-indigo-500 to-violet-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-55 transition-opacity duration-700 animate-[pulse-slow_4s_ease-in-out_infinite]" />

              {/* Photo — object-contain preserves full original proportions */}
              <div className="relative rounded-3xl overflow-hidden border border-violet-500/30 shadow-2xl bg-[#0a0a0a]">
                <Image
                  src="/avatar.jpg"
                  alt="Mohammad Asgari"
                  width={380}
                  height={500}
                  priority
                  className="w-[280px] md:w-[340px] h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03] block"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
