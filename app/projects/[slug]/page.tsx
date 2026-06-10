import { projects } from '@/data/projects'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: `/projects/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    notFound()
  }

  const getTagStyles = (tag: string) => {
    switch (tag) {
      case 'Architecture':
        return 'bg-blue-500/10 border border-blue-500/20 text-blue-400'
      case 'Infrastructure':
        return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
      case 'Research':
        return 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
      default:
        return 'bg-slate-500/10 border border-slate-500/20 text-slate-400'
    }
  }

  const isHighScore = parseFloat(project.score) >= 8.0
  const scoreClass = isHighScore
    ? 'bg-emerald-500/5 border border-emerald-500/15 text-emerald-400'
    : 'bg-amber-500/5 border border-amber-500/15 text-amber-400'

  // Table rows based on project
  const realVsDemoRows =
    project.id === 'self-healing-llmops'
      ? [
          { comp: 'FastAPI Service', real: 'Real routing, multi-tenant', demo: '—' },
          { comp: 'Evaluation Stack', real: 'Real LLM judge + heuristics', demo: 'Offline uses static mock' },
          { comp: 'Drift Detection', real: 'Drift sliding-window real', demo: '—' },
          { comp: 'Storage', real: 'PostgreSQL + Redis implemented', demo: 'SQLite in demo mode' },
          { comp: 'Neural Training', real: '—', demo: 'Simulated (no weight training)' },
        ]
      : project.id === 'clinical-graphrag'
      ? [
          { comp: 'Dense Retrieval', real: 'Real FAISS dense retrieval', demo: '—' },
          { comp: 'Sparse Retrieval', real: 'Real BM25 sparse matching', demo: '—' },
          { comp: 'Agent Workflow', real: 'Real LangGraph multi-agent orchestration', demo: '—' },
          { comp: 'Knowledge Graph', real: 'Real Graph RAG querying', demo: 'Simulated Neo4j traversal' },
          { comp: 'Response Generation', real: 'Real LLM API calls', demo: 'Simulated response text' },
        ]
      : null

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 pb-24 pt-28 px-6">
      <div className="container mx-auto max-w-4xl space-y-16">
        {/* 1. HERO BAND */}
        <div className="space-y-6 bg-gradient-to-br from-violet-950/10 via-indigo-950/5 to-transparent p-8 rounded-3xl border border-white/[0.04]">
          <Link href="/#projects" className="text-xs text-slate-400 hover:text-violet-400 transition-colors">
            ← All Projects
          </Link>
          <div className="flex items-center gap-3">
            <span className={`text-[10px] uppercase font-bold tracking-wider rounded-full px-2.5 py-1 ${getTagStyles(project.tag)}`}>
              {project.tag}
            </span>
            <span className={`text-[10px] font-bold rounded-full px-2.5 py-1 ${scoreClass}`}>
              Score: {project.score}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            {project.title}
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light max-w-3xl">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="text-xs bg-white/[0.05] border border-white/[0.08] text-slate-300 rounded-full px-3 py-1">
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/demos/${project.id}`}
              className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-md shadow-violet-600/10"
            >
              Live Demo →
            </Link>
            <a
              href={project.hfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.02] text-slate-300 text-xs font-semibold tracking-wide transition-all duration-300"
            >
              View on HuggingFace ↗
            </a>
          </div>
        </div>

        {/* 2. METRICS GRID */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span className="w-8 h-[1px] bg-violet-400"></span>
            METRICS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 hover:border-violet-500/20 transition-all duration-300">
                <div className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent mb-1">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 2.5 EVALUATION METHODOLOGY */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span className="w-8 h-[1px] bg-violet-400"></span>
            EVALUATION METHODOLOGY
          </div>
          <div className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6">
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
              The project audit score (out of 10) evaluates operational resilience, architectural design, component execution, and latency profiles. A score of 8.0 or higher designates a production-grade system with functional real-world deployments. Lower scores indicate research prototypes or experimental architectures utilizing simulation engines for validation.
            </p>
          </div>
        </div>

        {/* 3. ARCHITECTURE FLOW */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span className="w-8 h-[1px] bg-violet-400"></span>
            ARCHITECTURE PIPELINE
          </div>
          <div className="flex flex-wrap items-center gap-3 py-6 px-6 bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm rounded-2xl">
            {project.architectureFlow.map((step, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-xl px-4 py-2.5 text-xs text-slate-200 font-semibold tracking-wide uppercase">
                  {step}
                </div>
                {idx < project.architectureFlow.length - 1 && (
                  <span className="text-violet-400 font-bold text-sm shrink-0">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 4. WHAT'S REAL VS DEMO */}
        {realVsDemoRows && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <span className="w-8 h-[1px] bg-violet-400"></span>
              WHAT&apos;S REAL VS DEMO
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.03]">
                    <th className="p-4 font-bold text-slate-300">Component</th>
                    <th className="p-4 font-bold text-emerald-400">Real & Implemented</th>
                    <th className="p-4 font-bold text-amber-400">Demo / Simulated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {realVsDemoRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                      <td className="p-4 font-semibold text-slate-200">{row.comp}</td>
                      <td className="p-4 text-slate-400 font-light">{row.real}</td>
                      <td className="p-4 text-slate-400 font-light">{row.demo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. CTA BAND */}
        <div className="py-12 border-t border-white/[0.08] text-center space-y-6">
          <h3 className="text-xl font-bold text-slate-100">Ready to test the capabilities?</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/demos/${project.id}`}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-violet-600/10 text-center"
            >
              Try the live demo →
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3 rounded-xl border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.02] text-slate-300 font-semibold text-sm transition-all duration-300 text-center"
              >
                Source GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
