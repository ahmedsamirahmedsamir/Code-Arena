/** Hub concept graph: flanking parts, centered title, compact summary, applications row. */

import type { TrieVisualizerView } from '@/types/trie'

export type ConceptVisualizerView = TrieVisualizerView

export type ConceptIcon = 'trie' | 'search' | 'sparkles' | 'book' | 'layers' | 'tree'

export interface ConceptPart {
  id: string
  title: string
  alias?: string
  definition: string
}

export interface ConceptApplication {
  id: string
  label: string
  accent: string
  icon: ConceptIcon
  /** Short hook shown under the label in the graph */
  hook?: string
  /** Visualizer panel to open when this application is selected */
  view?: ConceptVisualizerView
}

export interface ConceptAppAnchor {
  id: string
  accent: string
  /** Horizontal center as % of graph width */
  pct: number
}

export interface ConceptGraphData {
  id: string
  title: string
  alias?: string
  /** Full definition; wrap key phrases in **double asterisks** for hand-drawn circle highlights */
  definition: string
  /** Extra definition nodes stacked above the main description (top → bottom) */
  parts?: ConceptPart[]
  applications: ConceptApplication[]
}
