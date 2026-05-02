export type SkillCategory = 'Research' | 'Optimization' | 'Tracking' | 'Content' | 'Compliance'

export interface SkillInput {
  name: string
  label: string
  type: 'text' | 'url' | 'number' | 'select' | 'textarea'
  required: boolean
  placeholder: string
  options?: string[]
}

export interface Skill {
  id: string
  slug: string
  title: string
  description: string
  category: SkillCategory
  inputs: SkillInput[]
  outputs: string[]
  sampleOutput: string
  installSnippet: string
  tags: string[]
  usageCount: number
  rating: number
}

export interface MetricDataPoint {
  date: string
  runs: number
  revenue: number
  conversions: number
}

export interface SavedRun {
  id: string
  skillSlug: string
  skillTitle: string
  skillCategory: SkillCategory
  createdAt: string
  duration: number
}

export interface RunResult {
  output: string
  duration: number
  tokensUsed: number
}

export const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Research: 'bg-blue-50 text-blue-700 border-blue-200',
  Optimization: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Tracking: 'bg-violet-50 text-violet-700 border-violet-200',
  Content: 'bg-amber-50 text-amber-700 border-amber-200',
  Compliance: 'bg-rose-50 text-rose-700 border-rose-200',
}
