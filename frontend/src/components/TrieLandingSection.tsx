import { useCallback, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { ApplicationFlowConnector } from '@/components/ApplicationFlowConnector'
import { DefinitionGraph } from '@/components/DefinitionGraph'
import { TrieVisualizer } from '@/components/TrieVisualizer'
import { TRIE_CONCEPT } from '@/content/data-structures'
import { useTrieSession } from '@/contexts/TrieSessionContext'
import type { ConceptAppAnchor, ConceptApplication } from '@/types/concept-graph'

export function TrieLandingSection() {
  const { activeAppId, mainView, setActiveAppId, setMainView, reset } = useTrieSession()
  const [appAnchors, setAppAnchors] = useState<ConceptAppAnchor[]>([])

  const activeConceptApp = TRIE_CONCEPT.applications.find((a) => a.id === activeAppId)

  const handleAppSelect = useCallback(
    (app: ConceptApplication) => {
      setActiveAppId(app.id)
      if (app.view) setMainView(app.view)
    },
    [setActiveAppId, setMainView],
  )

  const handleMainViewChange = useCallback(
    (view: Parameters<typeof setMainView>[0]) => {
      setMainView(view)
    },
    [setMainView],
  )

  return (
    <section aria-label="Trie" className="relative flex min-h-[calc(100dvh-3.5rem)] w-full flex-1 flex-col">
      <button
        type="button"
        onClick={reset}
        className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 sm:right-4 sm:px-3 sm:text-sm"
        title="Reset trie words, tabs, and saved session"
      >
        <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
        Reset
      </button>

      <DefinitionGraph
        data={TRIE_CONCEPT}
        activeAppId={activeAppId}
        onAppSelect={handleAppSelect}
        onAppLayout={setAppAnchors}
      />

      <ApplicationFlowConnector anchors={appAnchors} activeId={activeAppId} />

      <div className="relative flex min-h-0 flex-1 flex-col border-t border-slate-200 bg-gradient-to-b from-white via-white to-slate-50/80">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-60"
          style={{
            background: activeConceptApp
              ? `radial-gradient(ellipse 40% 100% at ${appAnchors.find((a) => a.id === activeAppId)?.pct ?? 50}% 0%, ${activeConceptApp.accent}18, transparent 70%)`
              : undefined,
          }}
        />

        <div className="flex min-h-0 flex-1 flex-col px-3 py-2 sm:px-4">
          <TrieVisualizer mainView={mainView} onMainViewChange={handleMainViewChange} />
        </div>
      </div>
    </section>
  )
}
