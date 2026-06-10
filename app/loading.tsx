export default function Loading() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#050505] gap-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent shadow-lg shadow-violet-500/10"></div>
      <p className="text-xs font-bold tracking-widest text-violet-400 uppercase animate-pulse">Loading...</p>
    </div>
  )
}
