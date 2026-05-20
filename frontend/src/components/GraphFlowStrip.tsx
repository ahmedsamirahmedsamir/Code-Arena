import { useMemo } from 'react'
import type { ContentGraph } from '@/types/graph'
import { graphHasContent, linearChainOrder } from '@/lib/content-graph'
import { ContentGraphView } from '@/components/ContentGraphView'
import { InlineList } from '@/components/InlineList'

type GraphFlowStripProps = {
  graph: ContentGraph
  className?: string
}

export function GraphFlowStrip({ graph, className = '' }: GraphFlowStripProps) {
  const ordered = useMemo(() => linearChainOrder(graph), [graph])

  if (!graphHasContent(graph)) return null
  if (!ordered) return <ContentGraphView graph={graph} compact />

  return (
    <InlineList
      className={className}
      items={ordered.map((node) => ({
        key: node.id,
        label: node.label,
        title: node.detail,
      }))}
    />
  )
}
