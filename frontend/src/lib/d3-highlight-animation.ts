import * as d3 from 'd3'

const FLOW_DASH = '10 6'
const FLOW_DURATION_MS = 1400
const FLOW_OFFSET = 32

/** Marquee dash along highlighted edges; returns cleanup to call on unmount / redraw. */
export function animateHighlightedPaths<Datum>(
  paths: d3.Selection<SVGPathElement, Datum, d3.BaseType, unknown>,
  isHighlighted: (d: Datum) => boolean,
) {
  const highlighted = paths.filter(isHighlighted)
  if (highlighted.empty()) return () => undefined

  highlighted.attr('stroke-linecap', 'round').attr('stroke-dasharray', FLOW_DASH).attr('stroke-dashoffset', 0)

  let active = true
  const tick = () => {
    if (!active) return
    highlighted
      .transition()
      .duration(FLOW_DURATION_MS)
      .ease(d3.easeLinear)
      .attr('stroke-dashoffset', -FLOW_OFFSET)
      .transition()
      .duration(0)
      .attr('stroke-dashoffset', 0)
      .on('end', tick)
  }
  tick()

  return () => {
    active = false
    highlighted.interrupt()
  }
}

/** Gentle pulse on nodes along the active path. */
export function animateHighlightedNodes<Datum>(
  circles: d3.Selection<SVGCircleElement, Datum, d3.BaseType, unknown>,
  isHighlighted: (d: Datum) => boolean,
  baseStrokeWidth: (d: Datum) => number,
) {
  const highlighted = circles.filter(isHighlighted)
  if (highlighted.empty()) return () => undefined

  let active = true
  const tick = () => {
    if (!active) return
    highlighted
      .transition()
      .duration(900)
      .ease(d3.easeSinInOut)
      .attr('stroke-width', (d) => baseStrokeWidth(d) + 1.5)
      .transition()
      .duration(900)
      .ease(d3.easeSinInOut)
      .attr('stroke-width', (d) => baseStrokeWidth(d))
      .on('end', tick)
  }
  tick()

  return () => {
    active = false
    highlighted.interrupt()
  }
}

/** Draw highlighted segments from hidden to visible when the path set changes. */
export function revealHighlightedPaths<Datum>(
  paths: d3.Selection<SVGPathElement, Datum, d3.BaseType, unknown>,
  isHighlighted: (d: Datum) => boolean,
) {
  paths.each(function (d) {
    const el = this as SVGPathElement
    if (!isHighlighted(d)) return
    const len = el.getTotalLength()
    d3.select(el)
      .attr('stroke-dasharray', `${len} ${len}`)
      .attr('stroke-dashoffset', len)
      .transition()
      .duration(550)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0)
      .on('end', function ended() {
        d3.select(el).attr('stroke-dasharray', FLOW_DASH)
      })
  })
}
