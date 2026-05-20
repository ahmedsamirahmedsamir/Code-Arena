/** Universal nodes-and-edges representation for curriculum copy and explanations. */

export interface GraphNode {
  id: string
  label: string
  detail?: string
}

export interface GraphEdge {
  id?: string
  from: string
  to: string
  label?: string
}

export interface ContentGraph {
  nodes: GraphNode[]
  edges: GraphEdge[]
}
