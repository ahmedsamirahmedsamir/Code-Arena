import { GraphControlsPopup } from '@/components/graph/GraphControlsBar'
import { GraphZoomControls } from '@/components/graph/GraphZoomControls'
import type { GraphLayoutControls } from '@/lib/graph-controls'
import type { D3ZoomActions } from '@/lib/d3-zoom-helpers'

type GraphViewToolbarProps = {
  zoom: D3ZoomActions | null
  controls?: GraphLayoutControls
  onControlsChange?: (next: GraphLayoutControls) => void
  onResetView?: () => void
}

export function GraphViewToolbar({ zoom, controls, onControlsChange, onResetView }: GraphViewToolbarProps) {
  const showLayout = controls && onControlsChange && onResetView

  return (
    <div className="absolute right-2 top-2 z-20 flex items-center gap-1.5">
      <GraphZoomControls actions={zoom} />
      {showLayout && (
        <GraphControlsPopup
          controls={controls}
          onChange={onControlsChange}
          onResetView={onResetView}
          zoom={zoom}
        />
      )}
    </div>
  )
}
