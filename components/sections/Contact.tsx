'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { siteConfig } from '@/data/site'
import { fadeUp, scaleIn, stagger, VIEWPORT, usePrefersReducedMotion } from '@/lib/animations'

type ContactApiResponse =
  | { success: true; message: string }
  | { success: false; message: string; fieldErrors?: Record<string, string[]> }

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(100),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
  honeypot: z.string().max(0),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function Contact() {
  const prefersReduced = usePrefersReducedMotion()
  const isAnimated = !prefersReduced

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitStatus('idle')
      setErrorMessage('')

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = (await response.json()) as ContactApiResponse

      if (!response.ok || !result.success) {
        throw new Error(result.success === false ? result.message : 'Something went wrong. Please try again.')
      }

      setSubmitStatus('success')
      reset()
    } catch (err: unknown) {
      setSubmitStatus('error')
      const msg = err instanceof Error ? err.message : 'Failed to send message. Please try again later.'
      setErrorMessage(msg)
    }
  }

  return (
    <section id="contact" className="py-20 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Label */}
        <SectionLabel label="CONTACT" />

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-12">
          Let&apos;s Build Something
        </h2>

        {/* Two Column Grid */}
        <motion.div
          variants={isAnimated ? stagger(0.15) : undefined}
          initial={isAnimated ? "hidden" : "visible"}
          whileInView={isAnimated ? "visible" : "visible"}
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
        >
          {/* Left Column: Info & Status */}
          <div className="space-y-8">
            <motion.div variants={isAnimated ? fadeUp : undefined} className="space-y-4">
              <h3 className="text-lg font-bold text-slate-100">
                Currently open to:
              </h3>
              <ul className="space-y-3.5">
                {[
                  'Research collaborations',
                  'Full-time AI/ML Engineering roles',
                  'PhD program opportunities',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-300 text-sm font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={isAnimated ? fadeUp : undefined}
              className="pt-6 border-t border-white/[0.08] space-y-4"
            >
              <div className="flex items-center gap-3.5 text-slate-300">
                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-violet-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Email</div>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium hover:text-violet-400 transition-colors">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-slate-300">
                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-violet-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Location</div>
                  <span className="text-sm font-medium">Turin, Italy</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form or Success State */}
          <div className="relative">
            {submitStatus === 'success' ? (
              <motion.div
                initial={isAnimated ? { scale: 0.8, opacity: 0 } : undefined}
                animate={isAnimated ? { scale: 1, opacity: 1 } : undefined}
                transition={isAnimated ? { duration: 0.5, ease: 'easeOut' as const } : undefined}
                className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 border-l-4 border-l-violet-400 min-h-[350px]"
              >
                <div className="w-12 h-12 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-100">Message sent!</h3>
                <p className="text-sm text-slate-400 font-light max-w-xs leading-relaxed">
                  I&apos;ll get back to you within 48 hours. Thank you for reaching out!
                </p>
              </motion.div>
            ) : (
              <motion.div
                variants={isAnimated ? scaleIn : undefined}
                className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 md:p-8"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Honeypot Field */}
                  <input
                    tabIndex={-1}
                    style={{ position: 'absolute', left: '-9999px' }}
                    type="text"
                    {...register('honeypot')}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-400">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        placeholder="Your name"
                        {...register('name')}
                        className={`w-full bg-white/[0.03] border ${
                          errors.name ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/[0.08] focus:border-violet-400/50'
                        } rounded-xl px-4 py-3 outline-none transition text-slate-100 placeholder-slate-600 text-sm`}
                      />
                      {errors.name && (
                        <p className="text-[10px] text-rose-500 font-medium">{errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-400">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="your@email.com"
                        {...register('email')}
                        className={`w-full bg-white/[0.03] border ${
                          errors.email ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/[0.08] focus:border-violet-400/50'
                        } rounded-xl px-4 py-3 outline-none transition text-slate-100 placeholder-slate-600 text-sm`}
                      />
                      {errors.email && (
                        <p className="text-[10px] text-rose-500 font-medium">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-semibold text-slate-400">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      required
                      placeholder="How can we collaborate?"
                      {...register('subject')}
                      className={`w-full bg-white/[0.03] border ${
                        errors.subject ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/[0.08] focus:border-violet-400/50'
                      } rounded-xl px-4 py-3 outline-none transition text-slate-100 placeholder-slate-600 text-sm`}
                    />
                    {errors.subject && (
                      <p className="text-[10px] text-rose-500 font-medium">{errors.subject.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-400">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      placeholder="Hi Mohammad, let's talk about..."
                      {...register('message')}
                      className={`w-full bg-white/[0.03] border ${
                        errors.message ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/[0.08] focus:border-violet-400/50'
                      } rounded-xl px-4 py-3 outline-none transition text-slate-100 placeholder-slate-600 text-sm resize-none`}
                    />
                    {errors.message && (
                      <p className="text-[10px] text-rose-500 font-medium">{errors.message.message}</p>
                    )}
                  </div>

                  {submitStatus === 'error' && (
                    <div className="text-xs text-rose-500 font-medium bg-rose-500/5 border border-rose-500/10 px-4 py-2.5 rounded-lg">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-violet-800 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-violet-600/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
