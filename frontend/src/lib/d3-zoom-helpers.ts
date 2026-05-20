import * as d3 from 'd3'

export const ZOOM_STEP = 1.22

export function fitGraphTransform(
  g: SVGGElement | null,
  width: number,
  height: number,
  padding: number,
  maxScale = 1.5,
) {
  const bbox = g?.getBBox()
  if (!bbox || bbox.width === 0) {
    return d3.zoomIdentity.translate(width / 2, height / 2).scale(1.05)
  }
  const scale = Math.min(
    (width - padding * 2) / bbox.width,
    (height - padding * 2) / bbox.height,
    maxScale,
  )
  const tx = width / 2 - scale * (bbox.x + bbox.width / 2)
  const ty = height / 2 - scale * (bbox.y + bbox.height / 2)
  return d3.zoomIdentity.translate(tx, ty).scale(scale)
}

export type D3ZoomActions = {
  zoomIn: () => void
  zoomOut: () => void
  resetView: () => void
}

export function bindZoomActions(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  zoom: d3.ZoomBehavior<SVGSVGElement, unknown>,
  fit: () => void,
): D3ZoomActions {
  return {
    zoomIn: () => {
      svg.transition().duration(200).call(zoom.scaleBy, ZOOM_STEP)
    },
    zoomOut: () => {
      svg.transition().duration(200).call(zoom.scaleBy, 1 / ZOOM_STEP)
    },
    resetView: fit,
  }
}
