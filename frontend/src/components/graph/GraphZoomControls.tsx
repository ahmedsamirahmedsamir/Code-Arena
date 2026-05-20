import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react'
import type { D3ZoomActions } from '@/lib/d3-zoom-helpers'

const btnClass =
  'inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white/95 text-slate-700 shadow-md backdrop-blur-sm transition-colors hover:border-violet-300 hover:text-violet-800 disabled:pointer-events-none disabled:opacity-40'

type GraphZoomControlsProps = {
  actions: D3ZoomActions | null
  className?: string
}

export function GraphZoomControls({ actions, className = '' }: GraphZoomControlsProps) {
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white/80 p-0.5 shadow-sm backdrop-blur-sm ${className}`}
      role="group"
      aria-label="Zoom"
    >
      <button
        type="button"
        title="Zoom out"
        disabled={!actions}
        onClick={() => actions?.zoomOut()}
        className={btnClass}
      >
        <ZoomOut className="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Zoom in"
        disabled={!actions}
        onClick={() => actions?.zoomIn()}
        className={btnClass}
      >
        <ZoomIn className="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Fit to view"
        disabled={!actions}
        onClick={() => actions?.resetView()}
        className={btnClass}
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
