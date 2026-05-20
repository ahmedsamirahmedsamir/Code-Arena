import type { ContentGraph } from '@/types/graph'
import { graphHasContent, linearChainOrder } from '@/lib/content-graph'
import { FormattedText } from '@/components/FormattedText'
import { ContentGraphView } from '@/components/ContentGraphView'
import { GraphFlowStrip } from '@/components/GraphFlowStrip'

type GraphTextProps = {
  graph: ContentGraph
  className?: string
  compact?: boolean
}

/** Plain copy for single-node graphs; full graph view when structure matters. */
export function GraphText({ graph, className = '', compact = false }: GraphTextProps) {
  if (!graphHasContent(graph)) return null

  if (graph.edges.length === 0 && graph.nodes.length === 1) {
    return (
      <p className={`leading-relaxed text-slate-600 ${className}`}>
        <FormattedText text={graph.nodes[0].label} />
      </p>
    )
  }

  if (linearChainOrder(graph)) {
    return <GraphFlowStrip graph={graph} className={className} />
  }

  return <ContentGraphView graph={graph} compact={compact} />
}
