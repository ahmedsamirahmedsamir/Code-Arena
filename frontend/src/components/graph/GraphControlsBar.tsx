import { useEffect, useRef, useState } from 'react'
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import type { D3ZoomActions } from '@/lib/d3-zoom-helpers'
import {
  DEFAULT_GRAPH_CONTROLS,
  type GraphLayoutControls,
  type GraphLinkStyle,
  type GraphOrientation,
} from '@/lib/graph-controls'

type GraphControlsPopupProps = {
  controls: GraphLayoutControls
  onChange: (next: GraphLayoutControls) => void
  onResetView: () => void
  zoom?: D3ZoomActions | null
}

const ORIENTATIONS: { value: GraphOrientation; title: string; glyph: string }[] = [
  { value: 'vertical', title: 'Vertical ↓', glyph: '↓' },
  { value: 'vertical-reverse', title: 'Vertical ↑', glyph: '↑' },
  { value: 'horizontal', title: 'Horizontal →', glyph: '→' },
  { value: 'horizontal-reverse', title: 'Horizontal ←', glyph: '←' },
]

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-md border border-slate-200 bg-slate-50/80 px-2 py-2">
      <legend className="px-1 font-hand text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </legend>
      {children}
    </fieldset>
  )
}

function MiniRange({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <label className="flex flex-col gap-0.5" title={label}>
      <span className="flex justify-between text-[10px] text-slate-500">
        <span>{label}</span>
        <span className="font-mono text-slate-700">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 w-full accent-violet-600"
      />
    </label>
  )
}

function ChipToggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`rounded px-2 py-1 text-[10px] font-medium ${
        checked ? 'bg-violet-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'
      }`}
    >
      {label}
    </button>
  )
}

function GraphControlsPanel({
  controls,
  onChange,
  onResetView,
  zoom,
}: GraphControlsPopupProps) {
  const patch = (partial: Partial<GraphLayoutControls>) => onChange({ ...controls, ...partial })

  return (
    <div className="flex flex-col gap-2">
      <Group title="Layout">
        <div className="flex flex-wrap gap-2">
          <div className="flex rounded border border-slate-200 bg-white p-0.5" role="group" aria-label="Orientation">
            {ORIENTATIONS.map(({ value, title, glyph }) => (
              <button
                key={value}
                type="button"
                title={title}
                onClick={() => patch({ orientation: value })}
                className={`min-w-[2rem] rounded px-1.5 py-1 font-mono text-sm ${
                  controls.orientation === value ? 'bg-violet-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {glyph}
              </button>
            ))}
          </div>
          <div className="flex rounded border border-slate-200 bg-white p-0.5">
            {(
              [
                ['orthogonal', 'Ortho'],
                ['curved', 'Curve'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => patch({ linkStyle: value as GraphLinkStyle })}
                className={`rounded px-2 py-1 text-[10px] font-medium ${
                  controls.linkStyle === value ? 'bg-violet-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </Group>

      <Group title="Spacing">
        <div className="grid grid-cols-2 gap-2">
          <MiniRange
            label="Sibling"
            value={controls.nodeSpacingX}
            min={40}
            max={160}
            step={4}
            onChange={(nodeSpacingX) => patch({ nodeSpacingX })}
          />
          <MiniRange
            label="Level"
            value={controls.nodeSpacingY}
            min={40}
            max={200}
            step={4}
            onChange={(nodeSpacingY) => patch({ nodeSpacingY })}
          />
          <MiniRange
            label="Branch"
            value={controls.separation}
            min={0.8}
            max={2.5}
            step={0.05}
            onChange={(separation) => patch({ separation })}
          />
          <MiniRange
            label="Node"
            value={controls.nodeRadius}
            min={12}
            max={36}
            step={1}
            onChange={(nodeRadius) => patch({ nodeRadius })}
          />
        </div>
      </Group>

      <Group title="Zoom">
        <div className="grid grid-cols-2 gap-2">
          <MiniRange
            label="Min"
            value={controls.zoomMin}
            min={0.05}
            max={1}
            step={0.05}
            onChange={(zoomMin) => patch({ zoomMin: Math.min(zoomMin, controls.zoomMax - 0.05) })}
          />
          <MiniRange
            label="Max"
            value={controls.zoomMax}
            min={1}
            max={6}
            step={0.25}
            onChange={(zoomMax) => patch({ zoomMax: Math.max(zoomMax, controls.zoomMin + 0.05) })}
          />
        </div>
      </Group>

      <Group title="Display">
        <div className="flex flex-wrap gap-1">
          <ChipToggle
            label="Labels"
            checked={controls.showEdgeLabels}
            onChange={(showEdgeLabels) => patch({ showEdgeLabels })}
          />
          <ChipToggle
            label="Word ends"
            checked={controls.showWordEndMarkers}
            onChange={(showWordEndMarkers) => patch({ showWordEndMarkers })}
          />
          <ChipToggle label="Animate" checked={controls.animate} onChange={(animate) => patch({ animate })} />
          <ChipToggle
            label="Dashed"
            checked={controls.dashedLinks}
            onChange={(dashedLinks) => patch({ dashedLinks })}
          />
        </div>
      </Group>

      <div className="flex gap-2 border-t border-dashed border-slate-200 pt-2">
        <button
          type="button"
          onClick={() => {
            zoom?.resetView()
            onResetView()
          }}
          className="flex flex-1 items-center justify-center gap-1 rounded-md border border-slate-200 bg-white py-1.5 text-xs text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Fit view
        </button>
        <button
          type="button"
          onClick={() => {
            onChange({ ...DEFAULT_GRAPH_CONTROLS })
            zoom?.resetView()
            onResetView()
          }}
          className="flex flex-1 items-center justify-center gap-1 rounded-md border border-slate-200 bg-white py-1.5 text-xs text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Defaults
        </button>
      </div>
    </div>
  )
}

/** Floating popup — keeps the graph area full height. */
export function GraphControlsPopup({ controls, onChange, onResetView, zoom }: GraphControlsPopupProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown, true)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium shadow-md backdrop-blur-sm transition-colors ${
          open
            ? 'border-violet-400 bg-violet-600 text-white'
            : 'border-slate-200/90 bg-white/95 text-slate-700 hover:border-violet-300 hover:text-violet-800'
        }`}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        Options
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Graph layout options"
          className="absolute right-0 top-full z-30 mt-1.5 w-[min(100vw-1.5rem,17rem)] rounded-lg border border-slate-200 bg-white p-2 shadow-xl"
        >
          <div className="mb-2 flex items-center justify-between gap-2 border-b border-dashed border-slate-100 pb-2">
            <span className="font-hand text-xs font-semibold text-slate-800">Layout & display</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <GraphControlsPanel
            controls={controls}
            onChange={onChange}
            onResetView={onResetView}
            zoom={zoom}
          />
        </div>
      )}
    </div>
  )
}
