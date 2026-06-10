'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '@/data/site'


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Demos', href: '#projects' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-white/[0.05] bg-[#050505]/80 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto max-w-6xl flex items-center justify-between px-6">
          <div className="w-0 md:w-auto"></div>

          {/* Center: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-slate-100 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {siteConfig.cvAvailable && (
              <a
                href={siteConfig.cvPath}
                className="text-xs px-4 py-2 rounded-full border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.02] text-slate-200 transition-all duration-300"
              >
                Download CV
              </a>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-slate-400 hover:text-slate-100 focus:outline-none transition-colors"
            aria-label="Open Menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
        />
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[280px] z-50 bg-[#050505] border-l border-white/[0.08] shadow-2xl p-8 flex flex-col gap-8 transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center">
          <span></span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-100 transition-colors"
            aria-label="Close Menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-6 text-base font-medium text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-slate-100 transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 mt-auto border-t border-white/[0.08] pt-6">
          {siteConfig.cvAvailable && (
            <a
              href={siteConfig.cvPath}
              className="text-center text-sm py-3 rounded-full border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.02] text-slate-200 transition-all duration-300"
            >
              Download CV
            </a>
          )}
        </div>
      </div>
    </>
  )
}
