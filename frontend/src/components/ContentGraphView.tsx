import { useId, useMemo, useState } from 'react'
import type { ContentGraph } from '@/types/graph'
import { edgeMidpoint, layoutContentGraph, NODE_HEIGHT, NODE_WIDTH } from '@/lib/graph-layout'
import { SketchBox } from '@/components/sketch'

type ContentGraphViewProps = {
  graph: ContentGraph
  /** Compact mode for cards and inline copy */
  compact?: boolean
  minHeight?: number
}

export function ContentGraphView({ graph, compact = false, minHeight }: ContentGraphViewProps) {
  const markerId = `arrow-${useId().replace(/:/g, '')}`
  const layout = useMemo(() => layoutContentGraph(graph), [graph])
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selected = layout.nodes.find((n) => n.id === selectedId)
  const height = Math.max(minHeight ?? (compact ? 160 : 220), layout.height)

  if (graph.nodes.length === 0) return null

  const nodeMap = new Map(layout.nodes.map((n) => [n.id, n]))

  return (
    <div className="space-y-3">
      <div className="relative w-full overflow-x-auto" style={{ minHeight: height }}>
        <svg
          width={layout.width}
          height={height}
          className="mx-auto block max-w-full"
          role="img"
          aria-label="Concept graph"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
            </marker>
          </defs>
          {graph.edges.map((edge, i) => {
            const from = nodeMap.get(edge.from)
            const to = nodeMap.get(edge.to)
            if (!from || !to) return null
            const { path, x, y } = edgeMidpoint(from, to)
            return (
              <g key={edge.id ?? `${edge.from}-${edge.to}-${i}`}>
                <path
                  d={path}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                  markerEnd={`url(#${markerId})`}
                />
                {edge.label && (
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-medium"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0">
          {layout.nodes.map((n) => (
            <div
              key={n.id}
              className="pointer-events-auto absolute"
              style={{ left: n.x, top: n.y, width: NODE_WIDTH, height: NODE_HEIGHT }}
            >
              <button
                type="button"
                onClick={() => setSelectedId((prev) => (prev === n.id ? null : n.id))}
                className="h-full w-full text-left"
                aria-pressed={selectedId === n.id}
              >
                <SketchBox
                  fill={selectedId === n.id ? '#fef9c3' : '#ffffff'}
                  stroke={selectedId === n.id ? '#ca8a04' : '#64748b'}
                  seed={n.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)}
                  padding={compact ? '0.35rem 0.5rem' : '0.45rem 0.55rem'}
                  className="h-full"
                >
                  <span
                    className={`font-hand block leading-tight text-slate-800 ${
                      compact ? 'text-[11px]' : 'text-xs'
                    }`}
                  >
                    {n.label}
                  </span>
                </SketchBox>
              </button>
            </div>
          ))}
        </div>
      </div>

      {selected?.detail && (
        <p className="text-sm leading-relaxed text-slate-600">{selected.detail}</p>
      )}
    </div>
  )
}
