import type { ContentGraph, GraphNode } from '@/types/graph'

export const NODE_WIDTH = 148
export const NODE_HEIGHT = 52
const H_GAP = 40
const V_GAP = 64
const PADDING = 24

export interface PositionedNode extends GraphNode {
  x: number
  y: number
}

export interface GraphLayout {
  nodes: PositionedNode[]
  width: number
  height: number
}

export function layoutContentGraph(graph: ContentGraph): GraphLayout {
  const { nodes, edges } = graph
  if (nodes.length === 0) {
    return { nodes: [], width: 200, height: 120 }
  }

  const ids = new Set(nodes.map((n) => n.id))
  const inDegree = new Map<string, number>()
  const out = new Map<string, string[]>()
  for (const n of nodes) {
    inDegree.set(n.id, 0)
    out.set(n.id, [])
  }
  for (const e of edges) {
    if (!ids.has(e.from) || !ids.has(e.to)) continue
    out.get(e.from)!.push(e.to)
    inDegree.set(e.to, (inDegree.get(e.to) ?? 0) + 1)
  }

  let roots = nodes.filter((n) => (inDegree.get(n.id) ?? 0) === 0).map((n) => n.id)
  if (roots.length === 0) roots = [nodes[0].id]

  const layer = new Map<string, number>()
  const queue = [...roots]
  for (const id of roots) layer.set(id, 0)

  while (queue.length > 0) {
    const id = queue.shift()!
    const d = layer.get(id) ?? 0
    for (const next of out.get(id) ?? []) {
      const nextLayer = Math.max(layer.get(next) ?? 0, d + 1)
      if (!layer.has(next) || nextLayer > (layer.get(next) ?? 0)) {
        layer.set(next, nextLayer)
        queue.push(next)
      }
    }
  }

  for (const n of nodes) {
    if (!layer.has(n.id)) layer.set(n.id, 0)
  }

  const byLayer = new Map<number, GraphNode[]>()
  let maxLayer = 0
  for (const n of nodes) {
    const L = layer.get(n.id) ?? 0
    maxLayer = Math.max(maxLayer, L)
    if (!byLayer.has(L)) byLayer.set(L, [])
    byLayer.get(L)!.push(n)
  }

  const positioned: PositionedNode[] = []
  let maxRowWidth = 0

  for (let L = 0; L <= maxLayer; L++) {
    const row = byLayer.get(L) ?? []
    const rowWidth = row.length * NODE_WIDTH + Math.max(0, row.length - 1) * H_GAP
    maxRowWidth = Math.max(maxRowWidth, rowWidth)
    const startX = PADDING + (maxRowWidth - rowWidth) / 2
    row.forEach((n, i) => {
      positioned.push({
        ...n,
        x: startX + i * (NODE_WIDTH + H_GAP),
        y: PADDING + L * (NODE_HEIGHT + V_GAP),
      })
    })
  }

  const width = Math.max(maxRowWidth + PADDING * 2, 240)
  const height = PADDING * 2 + (maxLayer + 1) * NODE_HEIGHT + maxLayer * V_GAP

  return { nodes: positioned, width, height }
}

export function edgeMidpoint(
  from: PositionedNode,
  to: PositionedNode,
): { x: number; y: number; path: string } {
  const x1 = from.x + NODE_WIDTH / 2
  const y1 = from.y + NODE_HEIGHT
  const x2 = to.x + NODE_WIDTH / 2
  const y2 = to.y
  const midY = (y1 + y2) / 2
  const path = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`
  return { x: (x1 + x2) / 2, y: midY, path }
}
