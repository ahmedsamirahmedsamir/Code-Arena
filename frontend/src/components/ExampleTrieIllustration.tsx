import { useState } from 'react'
import {
  ApplicationTrieDiagram,
  type PathStatus,
} from '@/components/applications/ApplicationTrieDiagram'
import { GraphViewToolbar } from '@/components/graph/GraphViewToolbar'
import type { D3ZoomActions } from '@/lib/d3-zoom-helpers'

type ExampleTrieIllustrationProps = {
  words: string[]
  query: string
  displayQuery?: string
  pathStatus: PathStatus
  highlightWordEnds?: boolean
  wordCounts?: Record<string, number>
  operation: string
  expected: string
}

function formatDictionaryFooter(words: string[], wordCounts?: Record<string, number>): string {
  if (wordCounts) {
    return words.map((w) => `${w}×${wordCounts[w] ?? 1}`).join(', ')
  }
  return words.join(', ')
}

export function ExampleTrieIllustration({
  words,
  query,
  displayQuery,
  pathStatus,
  highlightWordEnds = false,
  wordCounts,
  operation,
  expected,
}: ExampleTrieIllustrationProps) {
  const [zoom, setZoom] = useState<D3ZoomActions | null>(null)
  const footerQuery = displayQuery ?? query
  const dictionaryLabel = formatDictionaryFooter(words, wordCounts)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white">
          {operation}
        </span>
        <p className="min-w-0 flex-1 font-mono text-[11px] font-medium text-emerald-800">{expected}</p>
      </div>

      <div className="relative min-h-[min(50vh,380px)] flex-1 overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-inner">
        <GraphViewToolbar zoom={zoom} />
        <ApplicationTrieDiagram
          words={words}
          query={query}
          pathStatus={pathStatus}
          highlightWordEnds={highlightWordEnds}
          wordCounts={wordCounts}
          onZoomActionsChange={setZoom}
        />
      </div>

      <p className="font-mono text-[10px] text-slate-400">
        [{dictionaryLabel}] · {footerQuery}
      </p>
    </div>
  )
}
