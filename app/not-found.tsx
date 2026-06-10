import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] p-6 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 space-y-6 max-w-md">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent pb-1">
          404 — Page Not Found
        </h1>
        <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
          The page you are looking for has either been moved, deleted, or does not exist.
        </p>
        <div className="pt-4">
          <Link 
            href="/" 
            className="inline-flex px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-violet-600/10"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
