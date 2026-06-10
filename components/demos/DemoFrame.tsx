'use client'

import { useState, useEffect } from 'react'

interface DemoFrameProps {
  src: string
  title: string
  hfUrl: string
}

export default function DemoFrame({ src, title, hfUrl }: DemoFrameProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    // Set a safety timeout in case embedding is blocked or slow
    const timer = setTimeout(() => {
      if (isLoading) {
        setIsError(true)
        setIsLoading(false)
      }
    }, 10000)

    return () => clearTimeout(timer)
  }, [isLoading])

  return (
    <div className="relative w-full h-full bg-[#0a0a0a]">
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white/[0.02] animate-pulse">
          <div className="w-10 h-10 rounded-full border-2 border-violet-500/20 border-t-violet-400 animate-spin" />
          <div className="text-xs text-slate-400 font-medium tracking-wide">
            Loading HuggingFace Space...
          </div>
        </div>
      )}

      {/* Error Fallback */}
      {isError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-violet-950/20 via-indigo-950/20 to-black border border-white/[0.08] rounded-2xl gap-5">
          <div className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            {title} Demo
          </div>
          <p className="text-xs md:text-sm text-slate-400 max-w-md leading-relaxed font-light">
            If the interactive demo failed to embed inside this frame, it may be due to browser security restrictions or regional access limitations for HuggingFace.
          </p>
          <a
            href={hfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-violet-600/10 cursor-pointer"
          >
            Direct Link ↗
          </a>
          <span className="text-[10px] text-slate-500 font-medium">
            This demo may require HuggingFace to be accessible from your region.
          </span>
        </div>
      ) : (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className={`w-full h-full border-0 transition-opacity duration-500 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={() => setIsLoading(false)}
        />
      )}
    </div>
  )
}
