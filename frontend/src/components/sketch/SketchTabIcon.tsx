import { useEffect, useRef } from 'react'
import rough from 'roughjs/bin/rough'
import type { RoughSVG } from 'roughjs/bin/svg'
import { sketchBaseOpts, sketchPalette, type SketchPalette } from '@/components/sketch/sketch-palette'
import type { TrieCodeTabId } from '@/content/data-structures'

const VIEW = 20

function baseOpts(p: SketchPalette) {
  return sketchBaseOpts(p)
}

function drawDefinition(rc: RoughSVG, svg: SVGSVGElement, p: SketchPalette) {
  const o = baseOpts(p)
  svg.appendChild(
    rc.circle(10, 4.5, 5.2, { ...o, seed: 110, fill: p.accent, fillStyle: 'solid', strokeWidth: 1.5 }),
  )
  ;[
    [10, 7.2, 4.5, 13.5],
    [10, 7.2, 10, 14.8],
    [10, 7.2, 15.5, 13.5],
  ].forEach(([x1, y1, x2, y2], i) => {
    svg.appendChild(rc.line(x1, y1, x2, y2, { ...o, seed: 111 + i }))
  })
  ;[
    [4.5, 14.5, 3.6],
    [10, 15.8, 3.6],
    [15.5, 14.5, 3.6],
  ].forEach(([cx, cy, r], i) => {
    svg.appendChild(
      rc.circle(cx, cy, r * 2, { ...o, seed: 114 + i, fill: p.fill, fillStyle: 'solid' }),
    )
  })
  svg.appendChild(
    rc.rectangle(2, 16.5, 6, 2.8, {
      ...o,
      seed: 117,
      fill: p.highlight,
      fillStyle: 'solid',
      strokeWidth: 1.1,
    }),
  )
}

function drawInsert(rc: RoughSVG, svg: SVGSVGElement, p: SketchPalette) {
  const o = baseOpts(p)
  svg.appendChild(
    rc.rectangle(4, 3, 12, 11, { ...o, seed: 210, fill: p.fill, fillStyle: 'solid' }),
  )
  svg.appendChild(rc.line(10, 6, 10, 11.5, { ...o, seed: 211, strokeWidth: 2, stroke: p.accent }))
  svg.appendChild(rc.line(6.5, 8.8, 13.5, 8.8, { ...o, seed: 212, strokeWidth: 2, stroke: p.accent }))
  svg.appendChild(rc.line(10, 14, 10, 17.5, { ...o, seed: 213, strokeWidth: 1.6 }))
  svg.appendChild(rc.line(7.5, 16.5, 10, 18.5, { ...o, seed: 214, strokeWidth: 1.6 }))
  svg.appendChild(rc.line(12.5, 16.5, 10, 18.5, { ...o, seed: 215, strokeWidth: 1.6 }))
}

function drawSearch(rc: RoughSVG, svg: SVGSVGElement, p: SketchPalette) {
  const o = baseOpts(p)
  svg.appendChild(
    rc.circle(8.2, 8.2, 9.2, { ...o, seed: 310, fill: 'transparent', fillStyle: 'solid', strokeWidth: 1.6 }),
  )
  svg.appendChild(rc.line(14.2, 14.2, 18.2, 18.2, { ...o, seed: 311, strokeWidth: 2.1 }))
  svg.appendChild(
    rc.circle(8.2, 8.2, 2.4, {
      ...o,
      seed: 312,
      fill: p.highlight,
      fillStyle: 'solid',
      strokeWidth: 1,
    }),
  )
}

function drawStartsWith(rc: RoughSVG, svg: SVGSVGElement, p: SketchPalette) {
  const o = baseOpts(p)
  ;[3.5, 8.2, 12.9].forEach((x, i) => {
    svg.appendChild(
      rc.rectangle(x, 7.5, 3.8, 5.2, {
        ...o,
        seed: 410 + i,
        fill: i < 2 ? p.fill : p.highlight,
        fillStyle: 'solid',
      }),
    )
  })
  svg.appendChild(rc.line(2.5, 14.2, 17.5, 14.2, { ...o, seed: 413, strokeWidth: 1.5, stroke: p.accent }))
  for (let i = 0; i < 4; i++) {
    const x = 15.5 + i * 1.15
    svg.appendChild(
      rc.line(x, 10.2, x + 0.65, 10.2, { ...o, seed: 414 + i, stroke: p.accent, strokeWidth: 1.4 }),
    )
  }
}

const DRAWERS: Record<TrieCodeTabId, (rc: RoughSVG, svg: SVGSVGElement, p: SketchPalette) => void> = {
  definition: drawDefinition,
  insert: drawInsert,
  search: drawSearch,
  startsWith: drawStartsWith,
}

type SketchTabIconProps = {
  id: TrieCodeTabId
  active?: boolean
  className?: string
}

export function SketchTabIcon({ id, active = false, className = '' }: SketchTabIconProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    svg.replaceChildren()
    const rc = rough.svg(svg)

    DRAWERS[id](rc, svg, sketchPalette(active))
  }, [id, active])

  return (
    <svg
      ref={svgRef}
      width={VIEW}
      height={VIEW}
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      className={`shrink-0 overflow-visible ${className}`}
      aria-hidden
    />
  )
}
