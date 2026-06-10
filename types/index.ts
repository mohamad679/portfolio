export interface Project {
  id: string
  title: string
  description: string
  tag: 'Architecture' | 'Infrastructure' | 'Research'
  score: string
  stack: string[]
  hfUrl: string
  slug: string
  featured: boolean
  metrics: { label: string; value: string }[]
  architectureFlow: string[]  // steps for diagram
  githubUrl?: string
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  tags: string[]
  excerpt: string
  readingTime: string
}

export interface Skill {
  category: string
  items: string[]
  icon: string
}

export interface TimelineItem {
  year: string
  title: string
  subtitle: string
  description: string
  active?: boolean
}
