import { Project, Skill, TimelineItem } from '@/types'
import { siteConfig } from '@/data/site'

export const projects: Project[] = [
  {
    id: 'clinical-graphrag',
    title: 'Clinical GraphRAG Pro',
    description: 'Hybrid retrieval engine combining FAISS dense search, BM25 sparse ranking, and RRF fusion — orchestrated via a LangGraph multi-agent workflow with a temporal knowledge graph.',
    tag: 'Architecture',
    score: '7.8/10',
    stack: ['PyTorch', 'LangGraph', 'FAISS', 'FastAPI', 'Redis', 'BM25'],
    hfUrl: 'https://huggingface.co/spaces/mohi679/clinical-graphrag-pro',
    githubUrl: 'https://github.com/mohi679', // TODO: Replace with real repository URL when available
    slug: 'clinical-graphrag',
    featured: true,
    metrics: [
      { label: 'Audit Score', value: '7.8/10' },
      { label: 'Retrieval', value: 'Hybrid RRF' },
      { label: 'Backend', value: 'FastAPI + Redis' },
    ],
    architectureFlow: ['Query', 'FAISS Dense', 'BM25 Sparse', 'RRF Fusion', 'LangGraph Agent', 'Response'],
  },
  {
    id: 'self-healing-llmops',
    title: 'Self-Healing LLMOps',
    description: '16-phase LLMOps control plane with real-time drift detection, shadow/canary deployment, automatic rollback, and an OpenAI-compatible inference endpoint with pgvector, Redis, Prometheus, and OpenTelemetry.',
    tag: 'Infrastructure',
    score: '8.4/10',
    stack: ['FastAPI', 'Docker', 'Redis', 'PostgreSQL', 'pgvector', 'Prometheus', 'OpenTelemetry'],
    hfUrl: 'https://huggingface.co/spaces/mohi679/self-healing-llmops',
    githubUrl: 'https://github.com/mohi679', // TODO: Replace with real repository URL when available
    slug: 'self-healing-llmops',
    featured: true,
    metrics: [
      { label: 'Audit Score', value: '8.4/10' },
      { label: 'Phases', value: '16' },
      { label: 'Observability', value: 'OTel + Prometheus' },
    ],
    architectureFlow: ['RAG Query', 'Evaluator Stack', 'Drift Detector', 'Healing Service', 'Canary Rollout', 'Promote / Rollback'],
  },
  {
    id: 'neurosight',
    title: 'NeuroSight',
    description: 'Multimodal neurological diagnosis fusing 3D MRI via MONAI ViT, EEG signals via CNN+Transformer, and cognitive scores via CrossModalAttentionFusion. LangGraph orchestration for explainable diagnosis.',
    tag: 'Research',
    score: '8.0/10',
    stack: ['PyTorch', 'MONAI', 'Transformers', 'FastAPI', 'LangGraph', 'OpenCV'],
    hfUrl: 'https://huggingface.co/spaces/mohi679/neurosight',
    githubUrl: 'https://github.com/mohi679', // TODO: Replace with real repository URL when available
    slug: 'neurosight',
    featured: true,
    metrics: [
      { label: 'Audit Score', value: '8.0/10' },
      { label: 'Modalities', value: 'MRI + EEG + Cognitive' },
      { label: 'Fusion', value: 'CrossModalAttention' },
    ],
    architectureFlow: ['3D MRI → MONAI ViT', 'EEG → CNN+Transformer', 'Scores → MLP', 'CrossModalFusion', 'LangGraph Agent', 'Diagnosis'],
  },
]

export const skills: Skill[] = [
  { category: 'AI / ML', icon: 'brain', items: ['PyTorch', 'LangGraph', 'FAISS', 'MONAI', 'HuggingFace', 'OpenCV', 'scikit-learn', 'Transformers'] },
  { category: 'Data Science', icon: 'database', items: ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn', 'SciPy', 'SQL', 'Exploratory Data Analysis (EDA)', 'Statistical Modeling'] },
  { category: 'Languages', icon: 'code', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { category: 'Infrastructure', icon: 'server', items: ['FastAPI', 'Docker', 'Redis', 'PostgreSQL', 'pgvector', 'Prometheus', 'OpenTelemetry'] },
  { category: 'Frontend', icon: 'layout', items: ['Next.js', 'React', 'Tailwind CSS', 'Three.js', 'Framer Motion'] },
  { category: 'Tools & DevOps', icon: 'tool', items: ['Git', 'GitHub Actions', 'LangChain', 'HuggingFace Spaces', 'Linux'] },
]

export const experience: TimelineItem[] = [
  {
    year: '2023 – Present',
    title: 'AI Research Engineer',
    subtitle: 'Politecnico di Torino · Turin, Italy',
    description: 'Designed and deployed three production-grade AI systems published on HuggingFace Spaces: hybrid GraphRAG, multimodal neurological diagnosis, and self-healing LLMOps control plane.',
    active: true,
  },
  {
    year: '2024 – 2025',
    title: 'Data Scientist & AI Consultant',
    subtitle: 'Halal Gelatin Ltd · London, UK',
    description: 'Applied data science and AI solutions for business operations at Halal Gelatin Ltd, Level 18, 40 Bank Street, Canary Wharf, London.',
  },
  {
    year: '2021 – 2023',
    title: 'Data Scientist',
    subtitle: 'Freelance · Remote',
    description: 'Computer vision pipelines, time-series forecasting, and NLP classifiers for clients across healthcare and fintech.',
  },
]


export const education: TimelineItem[] = [
  {
    year: '2022 – Present',
    title: 'MSc Computer Engineering',
    subtitle: 'Politecnico di Torino · Turin, Italy',
    description: 'Specialization in data science, machine learning systems, and computer vision.',
    active: true,
  },
  {
    year: '2017 – 2022',
    title: 'BSc Computer Engineering',
    subtitle: siteConfig.university.bsc ? `${siteConfig.university.bsc} · Iran` : 'University · Iran',
    description: 'Core foundations: algorithms, signal processing, software engineering.',
  },
]
