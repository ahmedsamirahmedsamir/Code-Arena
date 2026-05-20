import type { GraphMainView } from '@/types/trie'
import { TrieGraphTab } from '@/components/TrieGraphTab'
import { type SearchHighlight } from '@/components/graph/D3TrieGraph'
import type { D3HierarchyNode } from '@/lib/trie/TrieNode'

type TrieVisualizerPanelProps = {
  trieWords: string[]
  wordsEmpty: boolean
  graphData: D3HierarchyNode
  highlightIds?: ReadonlySet<string>
  traceQuery?: string
  searchMode: SearchHighlight | null
  viewResetKey: number
  onResetView: () => void
  onLoadDefaults: () => void
  mainView: GraphMainView
  onMainViewChange: (view: GraphMainView) => void
}

export function TrieVisualizerPanel({
  mainView,
  onMainViewChange,
  ...props
}: TrieVisualizerPanelProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden p-2 sm:p-3">
        <TrieGraphTab mainView={mainView} onMainViewChange={onMainViewChange} {...props} />
      </div>
    </div>
  )
}
