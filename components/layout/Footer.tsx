import { Mail } from 'lucide-react'
import { siteConfig } from '@/data/site'

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function HuggingFaceIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
      <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
    </svg>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-8 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Copyright */}
        <div className="text-sm text-slate-500 font-medium order-3 md:order-1">
          {siteConfig.name} © {currentYear}
        </div>

        {/* Center: Tech Stack Info */}
        <div className="text-xs text-slate-500 font-light tracking-wide text-center order-2">
          Built with{' '}
          <span className="text-slate-400 font-medium">Next.js</span> ·{' '}
          <span className="text-slate-400 font-medium">Three.js</span> ·{' '}
          <span className="text-slate-400 font-medium">Framer Motion</span>
        </div>

        {/* Right: Social Links */}
        <div className="flex items-center gap-4 order-1 md:order-3">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-slate-100 transition-all duration-300"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://huggingface.co/mohi679"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-slate-100 transition-all duration-300"
            aria-label="HuggingFace"
          >
            <HuggingFaceIcon className="h-4 w-4" />
          </a>
          {siteConfig.linkedinUrl && (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-slate-100 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${siteConfig.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-slate-100 transition-all duration-300"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
