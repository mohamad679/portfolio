import { getPostBySlug, getAllPosts } from '@/lib/mdx'
import { projects } from '@/data/projects'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { ComponentPropsWithoutRef } from 'react'

interface BlogPostPageProps {
  params: Promise<{ post: string }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    post: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { post: slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

// Custom MDX styling components
const components = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1 className="text-3xl font-extrabold text-slate-100 mt-10 mb-4 tracking-tight" {...props} />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="text-2xl font-bold text-slate-100 mt-10 mb-4 tracking-tight border-b border-white/[0.06] pb-2" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="text-xl font-semibold text-slate-200 mt-8 mb-3 tracking-tight" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="text-slate-300 leading-relaxed font-light mb-6 text-sm md:text-base" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a 
      className="text-violet-400 hover:text-violet-300 transition-colors font-medium underline underline-offset-4" 
      target={props.href?.startsWith('http') ? '_blank' : undefined}
      rel={props.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props} 
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="list-disc list-inside space-y-2 mb-6 pl-4 text-slate-300 text-sm md:text-base font-light" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="list-decimal list-inside space-y-2 mb-6 pl-4 text-slate-300 text-sm md:text-base font-light" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="mb-1 text-slate-300 font-light" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="border-l-4 border-violet-500 bg-white/[0.02] rounded-r-xl p-4 my-6 italic text-slate-300 text-sm md:text-base font-light" {...props} />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code className="bg-white/[0.06] border border-white/[0.08] rounded px-1.5 py-0.5 text-xs text-violet-300 font-mono" {...props} />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-5 my-6 overflow-x-auto font-mono text-xs md:text-sm text-slate-200" {...props} />
  ),
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { post: slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Map post slug to related project
  const projectMapping: Record<string, string> = {
    'clinical-graphrag-architecture': 'clinical-graphrag',
    'self-healing-llmops': 'self-healing-llmops',
    'crossmodal-attention-fusion': 'neurosight',
  }

  const relatedProjectId = projectMapping[post.slug]
  const relatedProject = relatedProjectId 
    ? projects.find(p => p.id === relatedProjectId) 
    : null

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

  // Format date readable
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 pb-24 pt-28 px-6 relative z-10">
      {/* Decorative background grid/gradients */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto max-w-3xl space-y-12 relative z-10">
        {/* Back Link */}
        <Link 
          href="/#blog" 
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-violet-400 transition-colors group"
        >
          <svg 
            className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Blog
        </Link>

        {/* Post Metadata Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className={`text-[10px] uppercase font-bold tracking-wider rounded-full px-2.5 py-1 ${getTagStyles(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent leading-tight md:leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 font-light border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-violet-400/80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-violet-400/80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{post.readingTime}</span>
            </div>
          </div>
        </div>

        {/* MDX Body Content */}
        <article className="prose prose-invert max-w-none">
          <MDXRemote source={post.content} components={components} />
        </article>

        {/* Related Project */}
        {relatedProject && (
          <div className="pt-12 border-t border-white/[0.08] space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <span className="w-8 h-[1px] bg-violet-400"></span>
              Related Flagship Project
            </div>
            
            <div className="bg-white/[0.02] border border-white/[0.06] hover:border-violet-500/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 transition-all duration-300 group flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div className="space-y-4 max-w-xl">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-violet-400 transition-colors">
                    {relatedProject.title}
                  </h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                    Score {relatedProject.score}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed font-light">
                  {relatedProject.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {relatedProject.stack.slice(0, 4).map((tech) => (
                    <span 
                      key={tech} 
                      className="text-[10px] bg-white/[0.04] border border-white/[0.06] text-slate-400 rounded-md px-2.5 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                  {relatedProject.stack.length > 4 && (
                    <span className="text-[10px] text-slate-500 font-medium self-center pl-1">
                      +{relatedProject.stack.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex md:flex-col gap-3 w-full md:w-auto shrink-0 pt-4 md:pt-0">
                <Link
                  href={`/projects/${relatedProject.slug}`}
                  className="flex-1 md:flex-initial px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold text-center tracking-wide transition-all duration-300 shadow-md shadow-violet-600/10"
                >
                  View Details
                </Link>
                <Link
                  href={`/demos/${relatedProject.id}`}
                  className="flex-1 md:flex-initial px-5 py-2.5 rounded-xl border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.02] text-slate-300 text-xs font-semibold text-center tracking-wide transition-all duration-300"
                >
                  Try Demo
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
