import { useCallback, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { ApplicationFlowConnector } from '@/components/ApplicationFlowConnector'
import { DefinitionGraph } from '@/components/DefinitionGraph'
import { TrieExamplesPanel } from '@/components/TrieExamplesPanel'
import { TrieVisualizer } from '@/components/TrieVisualizer'
import { TRIE_CONCEPT } from '@/content/data-structures'
import { useTrieSession } from '@/contexts/useTrieSession'
import type { ConceptAppAnchor, ConceptApplication } from '@/types/concept-graph'

export function TrieLandingSection() {
  const { activeAppId, mainView, setActiveAppId, setMainView, reset, resetNonce } = useTrieSession()
  const [appAnchors, setAppAnchors] = useState<ConceptAppAnchor[]>([])

  const activeConceptApp = TRIE_CONCEPT.applications.find((a) => a.id === activeAppId)
  const simulationActive = mainView === 'trie'
  const examplesActive = mainView === 'examples'

  const handleAppSelect = useCallback(
    (app: ConceptApplication) => {
      setActiveAppId(app.id)
    },
    [setActiveAppId],
  )

  const handleSimulationSelect = useCallback(() => {
    setMainView('trie')
  }, [setMainView])

  const handleExamplesSelect = useCallback(() => {
    setMainView('examples')
  }, [setMainView])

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
        simulationActive={simulationActive}
        examplesActive={examplesActive}
        onAppSelect={handleAppSelect}
        onSimulationSelect={handleSimulationSelect}
        onExamplesSelect={handleExamplesSelect}
        onAppLayout={setAppAnchors}
      />

      <ApplicationFlowConnector
        anchors={appAnchors}
        activeId={simulationActive || examplesActive ? null : activeAppId}
      />

      <div className="relative flex min-h-0 flex-1 flex-col border-t border-slate-200 bg-gradient-to-b from-white via-white to-slate-50/80">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-60"
          style={{
            background:
              activeConceptApp || simulationActive || examplesActive
                ? `radial-gradient(ellipse 40% 100% at ${appAnchors.find((a) => a.id === activeAppId)?.pct ?? 50}% 0%, ${(activeConceptApp?.accent ?? (examplesActive ? TRIE_CONCEPT.examples?.accent : TRIE_CONCEPT.simulation?.accent) ?? '#7c3aed')}18, transparent 70%)`
                : undefined,
          }}
        />

        <div className="flex min-h-0 flex-1 flex-col px-3 pb-2 pt-4 sm:px-4 sm:pt-5">
          {examplesActive ? (
            <TrieExamplesPanel key={resetNonce} />
          ) : (
            <TrieVisualizer key={resetNonce} mainView={mainView} onMainViewChange={handleMainViewChange} />
          )}
        </div>
      </div>
    </section>
  )
}
