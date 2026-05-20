import { useEffect, useRef } from 'react'
import rough from 'roughjs/bin/rough'

export function SketchDivider({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const svg = svgRef.current
    if (!container || !svg) return

    const draw = () => {
      const { width } = container.getBoundingClientRect()
      if (width === 0) return

      svg.setAttribute('width', String(width))
      svg.setAttribute('height', '8')
      svg.replaceChildren()

      const rc = rough.svg(svg)
      const y = 4
      svg.appendChild(
        rc.line(0, y, width, y + 1, {
          roughness: 1.8,
          bowing: 2.5,
          stroke: '#cbd5e1',
          strokeWidth: 2,
          seed: 44,
        }),
      )
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(container)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={`my-6 ${className}`}>
      <svg ref={svgRef} className="w-full overflow-visible" aria-hidden />
    </div>
  )
}
