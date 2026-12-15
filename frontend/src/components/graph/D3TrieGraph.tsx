import { useEffect, useRef, type RefObject } from 'react'
import * as d3 from 'd3'
import { DEFAULT_GRAPH_CONTROLS, type GraphLayoutControls } from '@/lib/graph-controls'
import {
  animateHighlightedNodes,
  animateHighlightedPaths,
  revealHighlightedPaths,
} from '@/lib/d3-highlight-animation'
import { bindZoomActions, fitGraphTransform, type D3ZoomActions } from '@/lib/d3-zoom-helpers'
import type { D3HierarchyNode } from '@/lib/trie/TrieNode'
export type SearchHighlight = 'found' | 'prefix' | 'missing'

type D3TrieGraphProps = {
  data: D3HierarchyNode
  highlightIds?: ReadonlySet<string>
  searchMode?: SearchHighlight | null
  viewResetKey?: number
  controls?: GraphLayoutControls
  containerRef: RefObject<HTMLDivElement | null>
  onZoomActionsChange?: (actions: D3ZoomActions | null) => void
}

function isHorizontal(orientation: GraphLayoutControls['orientation']) {
  return orientation === 'horizontal' || orientation === 'horizontal-reverse'
}

function layoutPoint(
  d: d3.HierarchyPointNode<D3HierarchyNode>,
  orientation: GraphLayoutControls['orientation'],
): [number, number] {
  switch (orientation) {
    case 'vertical':
      return [d.x, d.y]
    case 'vertical-reverse':
      return [d.x, -d.y]
    case 'horizontal':
      return [d.y, d.x]
    case 'horizontal-reverse':
      return [-d.y, d.x]
  }
}

export function D3TrieGraph({
  data,
  highlightIds,
  searchMode = null,
  viewResetKey = 0,
  controls = DEFAULT_GRAPH_CONTROLS,
  containerRef,
  onZoomActionsChange,
}: D3TrieGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const zoomActionsRef = useRef<D3ZoomActions | null>(null)

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return

    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight
    const highlighted = highlightIds ?? new Set<string>()

    const highlightStroke =
      searchMode === 'found' ? '#059669' : searchMode === 'prefix' ? '#d97706' : '#2563eb'
    const highlightFill =
      searchMode === 'found' ? '#d1fae5' : searchMode === 'prefix' ? '#fef3c7' : '#dbeafe'

    d3.select(svgRef.current).selectAll('*').remove()

    const svg = d3
      .select(svgRef.current)
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('viewBox', `0 0 ${width} ${height}`)

    const g = svg.append('g')

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([controls.zoomMin, controls.zoomMax])
      .on('zoom', (event) => {
        g.attr('transform', event.transform)
      })
    svg.call(zoom)

    const horizontal = isHorizontal(controls.orientation)
    const treeLayout = d3
      .tree<D3HierarchyNode>()
      .separation((a, b) => (a.parent === b.parent ? 1 : controls.separation))

    if (horizontal) {
      treeLayout.nodeSize([controls.nodeSpacingY, controls.nodeSpacingX])
    } else {
      treeLayout.nodeSize([controls.nodeSpacingX, controls.nodeSpacingY])
    }

    const root = d3.hierarchy(data)
    treeLayout(root)
    const nodes = root.descendants() as d3.HierarchyPointNode<D3HierarchyNode>[]

    const links = root.links() as d3.HierarchyPointLink<D3HierarchyNode>[]

    const isLinkHighlighted = (d: d3.HierarchyPointLink<D3HierarchyNode>) =>
      highlighted.has(d.source.data.id) && highlighted.has(d.target.data.id)

    const isNodeHighlighted = (d: d3.HierarchyPointNode<D3HierarchyNode>) =>
      highlighted.has(d.data.id) && d.depth > 0

    const hasActivePath = highlighted.size > 1

    const linkPath = (link: d3.HierarchyPointLink<D3HierarchyNode>) => {
      const src = link.source as d3.HierarchyPointNode<D3HierarchyNode>
      const tgt = link.target as d3.HierarchyPointNode<D3HierarchyNode>
      const [sx, sy] = layoutPoint(src, controls.orientation)
      const [tx, ty] = layoutPoint(tgt, controls.orientation)

      if (controls.linkStyle === 'curved') {
        const midX = (sx + tx) / 2
        const midY = (sy + ty) / 2
        return horizontal
          ? `M${sx},${sy}Q${midX},${sy} ${tx},${ty}`
          : `M${sx},${sy}Q${sx},${midY} ${tx},${ty}`
      }

      if (horizontal) {
        return `M${sx},${sy}V${ty}H${tx}`
      }
      return `M${sx},${sy}H${tx}V${ty}`
    }

    const linkGroups = g
      .append('g')
      .attr('class', 'links')
      .selectAll('g')
      .data(links)
      .enter()
      .append('g')

    const linkPaths = linkGroups
      .append('path')
      .attr('d', (d) => linkPath(d))
      .attr('fill', 'none')
      .attr('stroke', (d) => (isLinkHighlighted(d) ? highlightStroke : '#cbd5e1'))
      .attr('stroke-width', (d) => (isLinkHighlighted(d) ? 3 : 2))
      .attr('stroke-opacity', (d) => (isLinkHighlighted(d) ? 1 : 0.55))
      .attr('stroke-dasharray', (d) =>
        isLinkHighlighted(d) ? null : controls.dashedLinks ? '5 4' : 'none',
      )
      .attr('class', (d) => (isLinkHighlighted(d) ? 'trie-path-highlight' : ''))

    if (controls.showEdgeLabels) {
      linkGroups
        .filter((d) => d.target.depth > 0)
        .append('text')
        .attr('transform', (d) => {
          const [mx, my] = layoutPoint(d.target, controls.orientation)
          return `translate(${mx},${my})`
        })
        .attr('text-anchor', 'middle')
        .attr('dy', horizontal ? -10 : -8)
        .attr('fill', '#64748b')
        .style('font-size', '11px')
        .style('font-family', 'var(--font-mono)')
        .style('pointer-events', 'none')
        .text((d) => d.target.data.name)
    }

    const nodeGroups = g
      .append('g')
      .attr('class', 'nodes')
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('transform', (d) => {
        const [px, py] = layoutPoint(d, controls.orientation)
        return `translate(${px},${py})`
      })
      .attr('opacity', controls.animate ? 0 : 1)

    const r = controls.nodeRadius
    const rootR = Math.max(16, r - 2)

    const nodeStrokeWidth = (d: d3.HierarchyPointNode<D3HierarchyNode>) =>
      isNodeHighlighted(d) ? 3.5 : 2.5

    const nodeCircles = nodeGroups
      .append('circle')
      .attr('r', (d) => (d.depth === 0 ? rootR : r))
      .attr('fill', (d) => {
        if (highlighted.has(d.data.id)) return highlightFill
        return d.data.isEndOfWord ? '#8b5cf6' : '#ffffff'
      })
      .attr('stroke', (d) => {
        if (highlighted.has(d.data.id)) return highlightStroke
        return d.data.isEndOfWord ? '#6d28d9' : '#94a3b8'
      })
      .attr('stroke-width', nodeStrokeWidth)
      .style('filter', (d) =>
        d.data.isEndOfWord ? 'drop-shadow(0 2px 6px rgba(139, 92, 246, 0.35))' : 'none',
      )
      .on('mouseover', function () {
        d3.select(this).transition().duration(150).attr('r', (d: unknown) => {
          const node = d as d3.HierarchyPointNode<D3HierarchyNode>
          return (node.depth === 0 ? rootR : r) + 4
        })
      })
      .on('mouseout', function () {
        d3.select(this).transition().duration(150).attr('r', (d: unknown) => {
          const node = d as d3.HierarchyPointNode<D3HierarchyNode>
          return node.depth === 0 ? rootR : r
        })
      })

    nodeGroups
      .append('text')
      .attr('dy', '0.35em')
      .attr('text-anchor', 'middle')
      .text((d) => (d.depth === 0 ? '◇' : d.data.name))
      .attr('fill', (d) => {
        if (highlighted.has(d.data.id)) return '#0f172a'
        return d.data.isEndOfWord ? '#faf5ff' : '#1e293b'
      })
      .style('font-size', (d) => (d.depth === 0 ? '14px' : '15px'))
      .style('font-weight', '700')
      .style('font-family', 'var(--font-mono)')
      .style('pointer-events', 'none')

    if (controls.showWordEndMarkers) {
      nodeGroups
        .filter((d) => d.data.isEndOfWord && d.depth > 0)
        .append('text')
        .attr('dy', '2.4em')
        .attr('text-anchor', 'middle')
        .text('●')
        .attr('fill', '#7c3aed')
        .style('font-size', '8px')
        .style('pointer-events', 'none')
    }

    if (controls.animate) {
      linkPaths
        .filter((d) => !isLinkHighlighted(d))
        .attr('stroke-dashoffset', function () {
          return controls.dashedLinks ? (this as SVGPathElement).getTotalLength() : 0
        })
        .transition()
        .duration(700)
        .attr('stroke-opacity', 0.55)
        .attr('stroke-dashoffset', 0)

      nodeGroups
        .transition()
        .duration(700)
        .delay((d) => d.depth * 120)
        .attr('opacity', 1)
    }

    let stopPathAnim: () => void = () => undefined
    let stopNodeAnim: () => void = () => undefined
    let highlightTimer: ReturnType<typeof setTimeout> | undefined

    const startHighlightAnimation = () => {
      if (!hasActivePath) return
      revealHighlightedPaths(linkPaths, isLinkHighlighted)
      highlightTimer = setTimeout(() => {
        stopPathAnim = animateHighlightedPaths(linkPaths, isLinkHighlighted)
        stopNodeAnim = animateHighlightedNodes(nodeCircles, isNodeHighlighted, nodeStrokeWidth)
      }, 560)
    }

    startHighlightAnimation()

    const fit = () => {
      const transform = fitGraphTransform(g.node(), width, height, 36, 1.5)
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
  }, [data, highlightIds, searchMode, controls, containerRef, onZoomActionsChange])

  useEffect(() => {
    zoomActionsRef.current?.resetView()
  }, [viewResetKey])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      if (!svgRef.current) return
      const w = el.clientWidth
      const h = el.clientHeight
      d3.select(svgRef.current).attr('viewBox', `0 0 ${w} ${h}`)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [containerRef])

  return (
    <svg ref={svgRef} className="relative z-[1] h-full w-full cursor-grab active:cursor-grabbing" />
  )
}
