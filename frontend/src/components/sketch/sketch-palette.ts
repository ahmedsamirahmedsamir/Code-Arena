export type SketchPalette = {
  stroke: string
  fill: string
  accent: string
  highlight: string
}

export function sketchPalette(active: boolean): SketchPalette {
  return active
    ? {
        stroke: '#faf5ff',
        fill: '#ddd6fe',
        accent: '#fde047',
        highlight: '#f0abfc',
      }
    : {
        stroke: '#334155',
        fill: '#f1f5f9',
        accent: '#7c3aed',
        highlight: '#fde047',
      }
}

export function sketchBaseOpts(p: SketchPalette) {
  return {
    roughness: 1.35,
    bowing: 1.75,
    stroke: p.stroke,
    strokeWidth: 1.35,
  }
}
