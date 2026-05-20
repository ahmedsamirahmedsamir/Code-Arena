import { useEffect, useMemo, useRef } from 'react'
import * as d3 from 'd3'
import {
  animateHighlightedNodes,
  animateHighlightedPaths,
  revealHighlightedPaths,
} from '@/lib/d3-highlight-animation'
import { bindZoomActions, fitGraphTransform, type D3ZoomActions } from '@/lib/d3-zoom-helpers'
import { trieFromWordCounts, trieFromWords } from '@/lib/trie/trie-helpers'
import type { D3HierarchyNode } from '@/lib/trie/TrieNode'

export type PathStatus = 'full' | 'prefix' | 'missing'

type ApplicationTrieDiagramProps = {
  words: string[]
  query: string
  pathStatus: PathStatus
  /** Extra node ids to pulse (e.g. suggestion leaves) */
  highlightWordEnds?: boolean
  /** Per-word insert counts — renders badges on terminal nodes */
  wordCounts?: Record<string, number>
  onZoomActionsChange?: (actions: D3ZoomActions | null) => void
}

export function ApplicationTrieDiagram({
  words,
  query,
  pathStatus,
  highlightWordEnds = false,
  wordCounts,
  onZoomActionsChange,
}: ApplicationTrieDiagramProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const zoomActionsRef = useRef<D3ZoomActions | null>(null)

  const trie = useMemo(
    () => (wordCounts ? trieFromWordCounts(wordCounts) : trieFromWords(words)),
    [words, wordCounts],
  )
  const graphData = useMemo(() => trie.toD3Format(), [trie])
  const pathIds = useMemo(() => new Set(trie.pathIdsFor(query.toLowerCase())), [trie, query])

  const pathStroke =
    pathStatus === 'full' ? '#059669' : pathStatus === 'prefix' ? '#d97706' : '#dc2626'
  const pathFill =
    pathStatus === 'full' ? '#d1fae5' : pathStatus === 'prefix' ? '#fef3c7' : '#fee2e2'

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return

    const width = containerRef.current.clientWidth
    const height = Math.max(280, containerRef.current.clientHeight)

    d3.select(svgRef.current).selectAll('*').remove()

    const svg = d3
      .select(svgRef.current)
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('viewBox', `0 0 ${width} ${height}`)

    const g = svg.append('g')

    const zoom = d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.2, 3]).on('zoom', (ev) => {
      g.attr('transform', ev.transform)
    })
    svg.call(zoom)

    const treeLayout = d3
      .tree<D3HierarchyNode>()
      .nodeSize([52, 72])
      .separation((a, b) => (a.parent === b.parent ? 1 : 1.2))

    const root = d3.hierarchy(graphData)
    treeLayout(root)
    const nodes = root.descendants() as d3.HierarchyPointNode<D3HierarchyNode>[]
    const links = root.links() as d3.HierarchyPointLink<D3HierarchyNode>[]

    const linkPath = (link: d3.HierarchyPointLink<D3HierarchyNode>) => {
      const sx = link.source.x
      const sy = link.source.y
      const tx = link.target.x
      const ty = link.target.y
      const midY = (sy + ty) / 2
      return `M${sx},${sy}V${midY}H${tx}V${ty}`
    }

    const isLinkHighlighted = (d: d3.HierarchyPointLink<D3HierarchyNode>) =>
      pathIds.has(d.source.data.id) && pathIds.has(d.target.data.id)

    const isNodeHighlighted = (d: d3.HierarchyPointNode<D3HierarchyNode>) =>
      pathIds.has(d.data.id) && d.depth > 0

    const hasActivePath = pathIds.size > 1 && query.length > 0

    const linkPaths = g
      .selectAll<SVGPathElement, d3.HierarchyPointLink<D3HierarchyNode>>('path.link')
      .data(links)
      .join('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('d', linkPath)
      .attr('stroke', (d) => (isLinkHighlighted(d) ? pathStroke : '#cbd5e1'))
      .attr('stroke-width', (d) => (isLinkHighlighted(d) ? 2.5 : 1.5))
      .attr('stroke-opacity', (d) => (isLinkHighlighted(d) ? 1 : 0.55))

    const nodeG = g
      .selectAll('g.node')
      .data(nodes)
      .join('g')
      .attr('transform', (d) => `translate(${d.x},${d.y})`)

    const nodeStrokeWidth = (d: d3.HierarchyPointNode<D3HierarchyNode>) =>
      isNodeHighlighted(d) ? 2.75 : 2

    const nodeCircles = nodeG
      .append('circle')
      .attr('r', (d) => (d.depth === 0 ? 14 : 16))
      .attr('fill', (d) => {
        if (pathIds.has(d.data.id)) return pathFill
        if (highlightWordEnds && d.data.isEndOfWord) return '#ede9fe'
        return d.data.isEndOfWord ? '#8b5cf6' : '#fff'
      })
      .attr('stroke', (d) => {
        if (pathIds.has(d.data.id)) return pathStroke
        return d.data.isEndOfWord ? '#6d28d9' : '#94a3b8'
      })
      .attr('stroke-width', nodeStrokeWidth)

    nodeG
      .append('text')
      .attr('dy', '0.35em')
      .attr('text-anchor', 'middle')
      .attr('fill', '#1e293b')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .style('font-family', 'var(--font-mono)')
      .text((d) => (d.depth === 0 ? '◇' : d.data.name))

    const countNodes = nodeG.filter(
      (d) => d.depth > 0 && (d.data.terminalCount ?? 0) > 0,
    )

    countNodes
      .append('circle')
      .attr('class', 'count-badge')
      .attr('cx', 13)
      .attr('cy', 13)
      .attr('r', 9)
      .attr('fill', '#f59e0b')
      .attr('stroke', '#b45309')
      .attr('stroke-width', 1.5)

    countNodes
      .append('text')
      .attr('class', 'count-label')
      .attr('x', 13)
      .attr('y', 13)
      .attr('dy', '0.35em')
      .attr('text-anchor', 'middle')
      .attr('fill', '#fff')
      .style('font-size', '9px')
      .style('font-weight', '700')
      .style('font-family', 'var(--font-mono)')
      .text((d) => String(d.data.terminalCount))

    let stopPathAnim: () => void = () => undefined
    let stopNodeAnim: () => void = () => undefined
    let highlightTimer: ReturnType<typeof setTimeout> | undefined

    if (hasActivePath) {
      revealHighlightedPaths(linkPaths, isLinkHighlighted)
      highlightTimer = setTimeout(() => {
        stopPathAnim = animateHighlightedPaths(linkPaths, isLinkHighlighted)
        stopNodeAnim = animateHighlightedNodes(nodeCircles, isNodeHighlighted, nodeStrokeWidth)
      }, 560)
    }

    const fit = () => {
      const transform = fitGraphTransform(g.node(), width, height, 32, 1.45)
      svg.transition().duration(250).call(zoom.transform, transform)
    }

    fit()
    const actions = bindZoomActions(svg, zoom, fit)
    zoomActionsRef.current = actions
    onZoomActionsChange?.(actions)

    return () => {
      if (highlightTimer) clearTimeout(highlightTimer)
      stopPathAnim()
      stopNodeAnim()
      zoomActionsRef.current = null
      onZoomActionsChange?.(null)
    }
  }, [graphData, pathIds, pathStatus, pathStroke, pathFill, highlightWordEnds, query, wordCounts, onZoomActionsChange])

  return (
    <div ref={containerRef} className="h-full min-h-[280px] w-full rounded-lg border border-slate-200 bg-slate-50">
      <svg ref={svgRef} className="h-full w-full min-h-[280px] cursor-grab active:cursor-grabbing" />
    </div>
  )
}
