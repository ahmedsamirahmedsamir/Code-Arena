import type { ContentGraph, GraphEdge, GraphNode } from '@/types/graph'

/** Build a graph from explicit nodes and edges (curriculum authoring). */
export function cg(nodes: GraphNode[], edges: GraphEdge[] = []): ContentGraph {
  return { nodes, edges }
}

/** Single-node graph — use for one-line summaries until you expand them. */
export function node(label: string, detail?: string): ContentGraph {
  return { nodes: [{ id: 'n0', label, detail }], edges: [] }
}

/** Left-to-right chain: A → B → C */
export function chain(...labels: string[]): ContentGraph {
  const nodes = labels.map((label, i) => ({ id: `n${i}`, label }))
  const edges = labels.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }))
  return { nodes, edges }
}

/** Hub-and-spoke: center connected to each spoke. */
export function star(center: string, spokes: string[]): ContentGraph {
  const nodes: GraphNode[] = [{ id: 'center', label: center }, ...spokes.map((label, i) => ({ id: `s${i}`, label }))]
  const edges = spokes.map((_, i) => ({ from: 'center', to: `s${i}` }))
  return { nodes, edges }
}

export function graphHasContent(graph: ContentGraph | undefined): boolean {
  return (graph?.nodes.length ?? 0) > 0
}

/** Ordered nodes when the graph is a simple path A → B → C; otherwise null. */
export function linearChainOrder(graph: ContentGraph): GraphNode[] | null {
  const { nodes, edges } = graph
  if (nodes.length === 0) return null
  if (nodes.length === 1) return nodes
  if (edges.length !== nodes.length - 1) return null

  const incoming = new Set(edges.map((e) => e.to))
  const starts = nodes.filter((n) => !incoming.has(n.id))
  if (starts.length !== 1) return null

  const byId = new Map(nodes.map((n) => [n.id, n]))
  const ordered: GraphNode[] = [starts[0]]

  while (ordered.length < nodes.length) {
    const last = ordered[ordered.length - 1]
    const edge = edges.find((e) => e.from === last.id)
    if (!edge) return null
    const next = byId.get(edge.to)
    if (!next) return null
    ordered.push(next)
  }

  return ordered
}
