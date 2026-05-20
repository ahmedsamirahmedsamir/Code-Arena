import { useState } from 'react'
import type { TrieApplication } from '@/content/data-structures'
import { ApplicationTrieDiagram } from '@/components/applications/ApplicationTrieDiagram'
import { useApplicationPanelData } from '@/components/applications/useApplicationPanelData'
import { GraphViewToolbar } from '@/components/graph/GraphViewToolbar'
import type { D3ZoomActions } from '@/lib/d3-zoom-helpers'

type ApplicationDiagramViewProps = {
  app: TrieApplication
  liveWords?: string[]
  liveQuery?: string
}

export function ApplicationDiagramView({ app, liveWords, liveQuery }: ApplicationDiagramViewProps) {
  const { resolved, pathStatus } = useApplicationPanelData(app, liveWords, liveQuery)
  const [zoom, setZoom] = useState<D3ZoomActions | null>(null)

  return (
    <div className="relative h-full min-h-[280px] w-full">
      <GraphViewToolbar zoom={zoom} />
      <ApplicationTrieDiagram
        words={resolved.samples}
        query={resolved.demoQuery}
        pathStatus={pathStatus}
        highlightWordEnds={resolved.id === 'autocomplete' || resolved.id === 'contact-search'}
        onZoomActionsChange={setZoom}
      />
    </div>
  )
}
