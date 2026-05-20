import { useRef, useState } from 'react'
import { ApplicationDiagramView } from '@/components/applications/ApplicationDiagramView'
import type { GraphMainView } from '@/types/trie'
import { D3TrieGraph, type SearchHighlight } from '@/components/graph/D3TrieGraph'
import { GraphCanvasShell } from '@/components/graph/GraphCanvasShell'
import { GraphViewToolbar } from '@/components/graph/GraphViewToolbar'
import type { D3ZoomActions } from '@/lib/d3-zoom-helpers'
import { TrieCodePanel } from '@/components/TrieCodePanel'
import { TRIE_APPLICATIONS } from '@/content/data-structures'
import { DEFAULT_GRAPH_CONTROLS } from '@/lib/graph-controls'
import type { D3HierarchyNode } from '@/lib/trie/TrieNode'

type TrieGraphTabProps = {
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

export function TrieGraphTab({
  trieWords,
  wordsEmpty,
  graphData,
  highlightIds,
  traceQuery,
  searchMode,
  viewResetKey,
  onResetView,
  onLoadDefaults,
  mainView,
  onMainViewChange,
}: TrieGraphTabProps) {
  const [graphControls, setGraphControls] = useState(DEFAULT_GRAPH_CONTROLS)
  const [graphZoom, setGraphZoom] = useState<D3ZoomActions | null>(null)
  const graphCanvasRef = useRef<HTMLDivElement>(null)

  const activeApp =
    mainView !== 'trie' ? TRIE_APPLICATIONS.find((a) => a.id === mainView) : undefined

  const codeColumn = (
    <div className="flex h-full min-h-0 w-full shrink-0 flex-col lg:w-96 xl:w-[28rem] 2xl:w-[32rem]">
      <TrieCodePanel
        searchMode={mainView === 'trie' ? searchMode : null}
        applicationId={activeApp?.id}
      />
    </div>
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1">
        {mainView === 'trie' ? (
          <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col gap-3 lg:flex-row lg:items-stretch">
            <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
              {wordsEmpty ? (
                <GraphCanvasShell className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <p className="relative z-[1] font-[family-name:var(--font-display)] text-xl font-bold text-slate-700">
                    Trie is empty
                  </p>
                  <p className="relative z-[1] mt-2 max-w-sm text-sm text-slate-500">
                    Insert a word or load defaults to see the graph.
                  </p>
                  <button
                    type="button"
                    onClick={onLoadDefaults}
                    className="relative z-[1] mt-6 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
                  >
                    Load cat, car, dog
                  </button>
                </GraphCanvasShell>
              ) : (
                <GraphCanvasShell
                  className="h-full"
                  canvasRef={graphCanvasRef}
                  toolbar={
                    <GraphViewToolbar
                      zoom={graphZoom}
                      controls={graphControls}
                      onControlsChange={setGraphControls}
                      onResetView={onResetView}
                    />
                  }
                >
                  <D3TrieGraph
                    containerRef={graphCanvasRef}
                    data={graphData}
                    highlightIds={highlightIds}
                    searchMode={searchMode}
                    viewResetKey={viewResetKey}
                    controls={graphControls}
                    onZoomActionsChange={setGraphZoom}
                  />
                </GraphCanvasShell>
              )}
            </div>
            {codeColumn}
          </div>
        ) : activeApp ? (
          activeApp.id === 'autocomplete' && wordsEmpty ? (
            <div className="flex h-full min-h-0 flex-1 flex-col items-center justify-center border-2 border-dashed border-slate-300/80 bg-[var(--color-surface)] p-8 text-center">
              <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-700">
                Add words to the live trie first
              </p>
              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Autocomplete uses your live trie dictionary. Insert words or load defaults, then open
                Autocomplete again.
              </p>
              <button
                type="button"
                onClick={() => {
                  onLoadDefaults()
                  onMainViewChange('autocomplete')
                }}
                className="mt-6 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
              >
                Load cat, car, dog
              </button>
            </div>
          ) : (
            <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col gap-3 lg:flex-row lg:items-stretch">
              <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden border border-slate-200/80 bg-slate-50/80 p-2">
                <ApplicationDiagramView app={activeApp} liveWords={trieWords} liveQuery={traceQuery} />
              </div>
              {codeColumn}
            </div>
          )
        ) : null}
      </div>
    </div>
  )
}
