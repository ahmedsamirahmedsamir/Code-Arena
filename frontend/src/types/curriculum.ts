import type { ContentGraph } from '@/types/graph'

export type ProblemStatus = 'not-started' | 'in-progress' | 'completed'

export type ExplanationKind = 'concept' | 'grownup' | 'kids' | 'scenario'

/** Each explanation lens is a nodes-and-edges graph. */
export type Explanations = Partial<Record<ExplanationKind, ContentGraph>>

export interface CodeSamples {
  golang?: string
  // future: python?, typescript?, etc.
}

export interface Problem {
  id: string
  slug: string
  title: string
  status: ProblemStatus
  leetcodeSlug?: string
  backendPath?: string
  explanations: Explanations
  code: CodeSamples
}

export interface Topic {
  id: string
  order: number
  title: string
  slug: string
  summary: ContentGraph
  datastructurePath?: string
  problems: Problem[]
}

export interface Phase {
  id: string
  number: number
  title: string
  slug: string
  tagline: ContentGraph
  topicOrderLabel: ContentGraph
  accent: string
  topics: Topic[]
}

export interface CurriculumMeta {
  title: string
  subtitle: ContentGraph
  approach: ContentGraph
  currentFocus: { phaseSlug: string; topicSlug: string; label: string }
  languages: { id: string; label: string; active: boolean }[]
}
