import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import rough from 'roughjs/bin/rough'
import type { Options } from 'roughjs/bin/core'

type SketchBoxProps = {
  children: ReactNode
  className?: string
  fill?: string
  stroke?: string
  strokeWidth?: number
  roughness?: number
  bowing?: number
  fillStyle?: Options['fillStyle']
  seed?: number
  style?: CSSProperties
  padding?: string
  /** Slight hover lift — use on interactive wrappers */
  hover?: boolean
}

export function SketchBox({
  children,
  className = '',
  fill = '#ffffff',
  stroke = '#1e293b',
  strokeWidth = 1.5,
  roughness = 1.3,
  bowing = 1.8,
  fillStyle = 'solid',
  seed = 1,
  style,
  padding = '1rem',
  hover = false,
}: SketchBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const svg = svgRef.current
    if (!container || !svg) return

    const draw = () => {
      const { width, height } = container.getBoundingClientRect()
      if (width === 0 || height === 0) return

      svg.setAttribute('width', String(width))
      svg.setAttribute('height', String(height))
      svg.replaceChildren()

      const rc = rough.svg(svg)
      const inset = 3
      const node = rc.rectangle(inset, inset, width - inset * 2, height - inset * 2, {
        roughness,
        bowing,
        stroke,
        strokeWidth,
        fill,
        fillStyle,
        seed,
      })
      svg.appendChild(node)
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(container)
    return () => ro.disconnect()
  }, [fill, stroke, strokeWidth, roughness, bowing, fillStyle, seed])

  return (
    <div
      ref={containerRef}
      className={`relative ${hover ? 'transition-transform duration-200 hover:-translate-y-0.5' : ''} ${className}`}
      style={style}
    >
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      />
      <div className="relative" style={{ padding }}>
        {children}
      </div>
    </div>
  )
}
