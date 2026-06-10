import { projects } from '@/data/projects'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import DemoFrame from '@/components/demos/DemoFrame'

interface DemoPageProps {
  params: Promise<{ project: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    project: p.id,
  }))
}

export async function generateMetadata({ params }: DemoPageProps): Promise<Metadata> {
  const { project: projectId } = await params
  const project = projects.find((p) => p.id === projectId)
  if (!project) return {}
  return {
    title: `Live Demo: ${project.title}`,
    description: `Interactive demo of ${project.title}. ${project.description.slice(0, 100)}...`,
  }
}

const spaceUrls: Record<string, string> = {
  'clinical-graphrag': 'https://mohi679-clinical-graphrag-pro.hf.space',
  'self-healing-llmops': 'https://mohi679-self-healing-llmops.hf.space',
  'neurosight': 'https://mohi679-neurosight.hf.space',
}

const explainTexts: Record<string, string> = {
  'clinical-graphrag': 'An interactive RAG interface demonstrating hybrid retrieval. Enter a clinical query to see FAISS dense retrieval, BM25 sparse matching, and RRF fusion in action.',
  'self-healing-llmops': 'A monitoring dashboard for an LLMOps control plane. The demo runs in lightweight mode with SQLite and deterministic evaluation — no external API keys needed.',
  'neurosight': 'A multimodal diagnosis interface combining 3D MRI, EEG, and cognitive scores. Demo uses synthetic patient data to showcase the CrossModalAttentionFusion pipeline.',
}

const scopeTexts: Record<string, string> = {
  'clinical-graphrag': 'The search index, ranking fusion, and orchestration agent are fully functional. Knowledge graph lookups are simulated for this web version to run without an active Neo4j cluster database.',
  'self-healing-llmops': 'The monitoring metrics and health checks are live. The self-healing evaluation loops run on mock container structures so you can inspect the logic without deploying a full Kubernetes pod cluster.',
  'neurosight': 'The ViT and CrossModalAttention pipelines run locally inside the HuggingFace environment. Patient profiles are synthetic, but model inference uses real pre-trained weights.',
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { project: projectId } = await params
  const project = projects.find((p) => p.id === projectId)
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

  const spaceUrl = spaceUrls[projectId] || project.hfUrl
  const explainText = explainTexts[projectId] || ''
  const scopeText = scopeTexts[projectId] || ''

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 pb-24 pt-28 px-6">
      <div className="container mx-auto max-w-5xl space-y-8">
        {/* 1. DEMO HEADER */}
        <div className="space-y-4">
          <Link href={`/projects/${project.slug}`} className="text-xs text-slate-400 hover:text-violet-400 transition-colors">
            ← Back to Projects
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-100">
                  {project.title}
                </h1>
                <span className={`text-[10px] uppercase font-bold tracking-wider rounded-full px-2.5 py-1 ${getTagStyles(project.tag)}`}>
                  {project.tag}
                </span>
              </div>
              <p className="text-slate-400 text-xs md:text-sm mt-1.5 font-light">
                Live Interactive Sandbox Environment
              </p>
            </div>
            {/* Stack badges */}
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="text-[10px] bg-white/[0.05] border border-white/[0.08] text-slate-400 rounded-full px-2.5 py-0.5">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2. IFRAME EMBED */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/[0.08] h-[680px] md:h-[700px] shadow-2xl bg-black">
          <DemoFrame src={spaceUrl} title={project.title} hfUrl={project.hfUrl} />
        </div>

        {/* 3. DEMO NOTES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide">
              What you&apos;re looking at
            </h3>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
              {explainText}
            </p>
          </div>
          <div className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide">
              Demo Scope
            </h3>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
              {scopeText}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
