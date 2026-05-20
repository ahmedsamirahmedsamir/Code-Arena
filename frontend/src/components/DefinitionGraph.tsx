import { useRef } from 'react'
import type { ConceptAppAnchor, ConceptApplication, ConceptGraphData } from '@/types/concept-graph'
import { D3ConceptGraph } from '@/components/graph/D3ConceptGraph'
import { graphMinHeight, graphMinWidth } from '@/lib/concept-graph-layout'

type DefinitionGraphProps = {
  data: ConceptGraphData
  activeAppId?: string | null
  simulationActive?: boolean
  examplesActive?: boolean
  onAppSelect?: (app: ConceptApplication) => void
  onSimulationSelect?: () => void
  onExamplesSelect?: () => void
  onAppLayout?: (anchors: ConceptAppAnchor[]) => void
}

export function DefinitionGraph({
  data,
  activeAppId = null,
  simulationActive = false,
  examplesActive = false,
  onAppSelect,
  onSimulationSelect,
  onExamplesSelect,
  onAppLayout,
}: DefinitionGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const minHeight = graphMinHeight(
    data.definition,
    data.alias,
    data.applications,
    900,
    data.parts ?? [],
    data.simulation,
    data.examples,
  )
  const minWidth = graphMinWidth(
    900,
    data.applications.length,
    data.parts?.length ?? 0,
    Boolean(data.simulation),
    Boolean(data.examples),
  )

  return (
    <section aria-label={data.title} className="shrink-0">
      <div
        ref={containerRef}
        className="relative w-full shrink-0 overflow-x-auto bg-[radial-gradient(circle_at_22%_42%,rgba(253,224,71,0.1),transparent_38%),radial-gradient(circle_at_50%_38%,rgba(139,92,246,0.1),transparent_40%),radial-gradient(circle_at_78%_42%,rgba(253,224,71,0.09),transparent_38%),radial-gradient(circle_at_50%_88%,rgba(99,102,241,0.08),transparent_40%)]"
        style={{ height: minHeight, minWidth }}
      >
        <D3ConceptGraph
          data={data}
          containerRef={containerRef}
          activeAppId={activeAppId}
          simulationActive={simulationActive}
          examplesActive={examplesActive}
          onAppSelect={onAppSelect}
          onSimulationSelect={onSimulationSelect}
          onExamplesSelect={onExamplesSelect}
          onAppLayout={onAppLayout}
        />
      </div>
    </section>
  )
}
