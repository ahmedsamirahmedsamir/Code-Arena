export type GraphOrientation = 'vertical' | 'vertical-reverse' | 'horizontal' | 'horizontal-reverse'

export type GraphLinkStyle = 'orthogonal' | 'curved'

export type GraphLayoutControls = {
  orientation: GraphOrientation
  linkStyle: GraphLinkStyle
  /** Spacing between siblings (primary axis spread). */
  nodeSpacingX: number
  /** Spacing between depth levels. */
  nodeSpacingY: number
  /** Cousin separation multiplier (siblings use 1). */
  separation: number
  nodeRadius: number
  showEdgeLabels: boolean
  showWordEndMarkers: boolean
  animate: boolean
  dashedLinks: boolean
  zoomMin: number
  zoomMax: number
}

export const DEFAULT_GRAPH_CONTROLS: GraphLayoutControls = {
  orientation: 'vertical',
  linkStyle: 'curved',
  nodeSpacingX: 72,
  nodeSpacingY: 96,
  separation: 1.25,
  nodeRadius: 22,
  showEdgeLabels: true,
  showWordEndMarkers: true,
  animate: true,
  dashedLinks: true,
  zoomMin: 0.15,
  zoomMax: 4,
}

export const ORIENTATION_OPTIONS: { value: GraphOrientation; label: string }[] = [
  { value: 'vertical', label: 'Vertical ↓' },
  { value: 'vertical-reverse', label: 'Vertical ↑' },
  { value: 'horizontal', label: 'Horizontal →' },
  { value: 'horizontal-reverse', label: 'Horizontal ←' },
]
