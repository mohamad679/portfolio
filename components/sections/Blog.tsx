'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionLabel from '@/components/ui/SectionLabel'
import { fadeUp, scaleIn, stagger, VIEWPORT, usePrefersReducedMotion } from '@/lib/animations'

export interface BlogPostBrief {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  readingTime: string
}

interface BlogSectionProps {
  posts: BlogPostBrief[]
}

export default function Blog({ posts }: BlogSectionProps) {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  const getTagStyles = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'graphrag':
      case 'multi-modal ai':
        return 'bg-blue-500/10 border border-blue-500/20 text-blue-400'
      case 'llmops':
      case 'vit':
        return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
      case 'langgraph':
      case 'eeg':
        return 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
      default:
        return 'bg-violet-500/10 border border-violet-500/20 text-violet-400'
    }
  }

  const hoverConfig = isAnimated
    ? {
        y: -8,
        borderColor: 'rgba(167, 139, 250, 0.4)', // border-violet-400/40
        boxShadow: '0 25px 50px rgba(167, 139, 250, 0.15)',
      }
    : undefined

  return (
    <section id="blog" className="py-20 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Label */}
        <SectionLabel label="BLOG" />

        {/* Section Title */}
        <motion.h2
          variants={isAnimated ? fadeUp : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-12"
        >
          Technical Deep Dives
        </motion.h2>

        {/* Blog Grid */}
        <motion.div
          variants={isAnimated ? stagger(0.2) : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {posts.map((post) => {
            // Format date readable
            const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })

            return (
              <motion.div
                key={post.slug}
                variants={isAnimated ? scaleIn : undefined}
                whileHover={hoverConfig}
                className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 flex flex-col justify-between gap-6 transition-all duration-300 group"
              >
                {/* Meta details & Tag */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className={`text-[9px] uppercase font-bold tracking-wider rounded-full px-2 py-0.5 ${getTagStyles(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Date & Reading Time */}
                  <div className="flex items-center gap-4 text-[11px] text-slate-500 font-light">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      {formattedDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {post.readingTime}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-violet-400 transition-colors duration-300 line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed line-clamp-3 font-light">
                      {post.description}
                    </p>
                  </div>
                </div>

                {/* Read Link */}
                <div className="pt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors group/link"
                  >
                    Read Article 
                    <svg 
                      className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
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
