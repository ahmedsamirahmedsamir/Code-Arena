import type { ConceptApplication, ConceptPart } from '@/types/concept-graph'

export const TITLE_W = 118
export const TITLE_H = 128
export const SIDE_DESC_MAX_W = 268
export const SIDE_DESC_MIN_W = 200
export const MAIN_DESC_MAX_W = 320
export const MAIN_DESC_MIN_W = 220
export const DESC_PAD_X = 12
export const DESC_PAD_Y = 10
export const APP_W = 128
export const APP_H_MIN = 46
export const APP_PAD_X = 10
export const APP_PAD_Y = 8
export const APP_ICON_BOX = 28
export const APP_INNER_GAP = 8
export const APP_GAP = 8
export const ROW_GAP = 12
export const PART_TITLE_H = 14
export const GRAPH_V_PAD = 16
export const GRAPH_H_MARGIN = 20
export const HUB_GAP = 14
export const TITLE_DESC_GAP = 10

export function sideDescWidth(containerWidth: number): number {
  const available = containerWidth - TITLE_W - HUB_GAP * 2 - GRAPH_H_MARGIN * 2
  return Math.min(SIDE_DESC_MAX_W, Math.max(SIDE_DESC_MIN_W, Math.floor(available / 2)))
}

export function mainDescWidth(containerWidth: number): number {
  return Math.min(MAIN_DESC_MAX_W, Math.max(MAIN_DESC_MIN_W, containerWidth * 0.28))
}

export function descCharsPerLine(width: number): number {
  return Math.max(24, Math.floor((width - DESC_PAD_X * 2 - 14) / 6.5))
}

export function descHeight(definition: string, alias: string | undefined, width: number): number {
  const charsPerLine = descCharsPerLine(width)
  const lines = Math.max(1, Math.ceil(definition.length / charsPerLine))
  return DESC_PAD_Y * 2 + (alias ? 14 : 0) + lines * 15 + 2
}

export function appTextAreaWidth(): number {
  return APP_W - APP_PAD_X * 2 - APP_ICON_BOX - APP_INNER_GAP
}

function textLineCount(text: string, charsPerLine: number): number {
  const words = text.split(/\s+/)
  let lines = 1
  let lineLen = 0
  for (const word of words) {
    const wordLen = word.length + (lineLen > 0 ? 1 : 0)
    if (lineLen + wordLen > charsPerLine && lineLen > 0) {
      lines++
      lineLen = word.length
    } else {
      lineLen += wordLen
    }
  }
  return Math.max(1, lines)
}

export function appHeight(app: ConceptApplication): number {
  const charsPerLine = Math.max(6, Math.floor(appTextAreaWidth() / 6.8))
  const labelLines = textLineCount(app.label, charsPerLine)
  const hookLines = app.hook ? textLineCount(app.hook, charsPerLine) : 0
  const textBlockH = labelLines * 15 + (app.hook ? 2 + hookLines * 13 : 0)
  return Math.max(APP_H_MIN, APP_PAD_Y * 2 + Math.max(APP_ICON_BOX, textBlockH))
}

export function appsBlockHeight(applications: ConceptApplication[]): number {
  if (applications.length === 0) return 0
  return Math.max(...applications.map(appHeight))
}

export function appsBlockWidth(count: number): number {
  if (count === 0) return 0
  return count * APP_W + (count - 1) * APP_GAP
}

export type PositionedApp = ConceptApplication & { x: number; y: number; w: number; h: number }

export type PositionedPart = ConceptPart & { x: number; y: number; w: number; h: number }

export interface ConceptLayout {
  width: number
  height: number
  title: { x: number; y: number; w: number; h: number }
  parts: PositionedPart[]
  desc: { x: number; y: number; w: number; h: number }
  apps: PositionedApp[]
}

export function partDescHeight(part: ConceptPart, width: number): number {
  return PART_TITLE_H + descHeight(part.definition, part.alias, width)
}

/** Flanking hub: parts left/right, title center, compact main desc, apps bottom. */
export function layoutConceptGraph(
  containerWidth: number,
  definition: string,
  alias: string | undefined,
  applications: ConceptApplication[],
  parts: ConceptPart[] = [],
): ConceptLayout {
  const sideW = sideDescWidth(containerWidth)
  const mainW = mainDescWidth(containerWidth)
  const leftPart = parts[0]
  const rightPart = parts[1]
  const leftH = leftPart ? partDescHeight(leftPart, sideW) : 0
  const rightH = rightPart ? partDescHeight(rightPart, sideW) : 0
  const mainH = descHeight(definition, alias, mainW)

  const hubRowH = Math.max(TITLE_H, leftH, rightH, parts.length === 0 ? mainH : 0)
  const appsH = appsBlockHeight(applications)
  const appsW = appsBlockWidth(applications.length)

  const hubContentW =
    (leftPart ? sideW + HUB_GAP : 0) + TITLE_W + (rightPart ? HUB_GAP + sideW : 0)
  const width = Math.max(
    containerWidth,
    hubContentW + GRAPH_H_MARGIN * 2,
    appsW + GRAPH_H_MARGIN * 2,
    mainW + GRAPH_H_MARGIN * 2,
  )
  const centerX = width / 2

  const hubY = GRAPH_V_PAD
  const titleX = centerX - TITLE_W / 2
  const titleY = hubY + (hubRowH - TITLE_H) / 2

  const positionedParts: PositionedPart[] = []
  if (leftPart) {
    positionedParts.push({
      ...leftPart,
      x: titleX - HUB_GAP - sideW,
      y: hubY + (hubRowH - leftH) / 2,
      w: sideW,
      h: leftH,
    })
  }
  if (rightPart) {
    positionedParts.push({
      ...rightPart,
      x: titleX + TITLE_W + HUB_GAP,
      y: hubY + (hubRowH - rightH) / 2,
      w: sideW,
      h: rightH,
    })
  }

  const descY = hubY + hubRowH + TITLE_DESC_GAP
  const descX = centerX - mainW / 2

  const appsY = descY + mainH + ROW_GAP
  const height = appsY + appsH + GRAPH_V_PAD
  const appsStartX = centerX - appsW / 2

  return {
    width,
    height,
    title: { x: titleX, y: titleY, w: TITLE_W, h: TITLE_H },
    parts: positionedParts,
    desc: { x: descX, y: descY, w: mainW, h: mainH },
    apps: applications.map((app, i) => ({
      ...app,
      x: appsStartX + i * (APP_W + APP_GAP),
      y: appsY,
      w: APP_W,
      h: appHeight(app),
    })),
  }
}

export function linkPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
): string {
  const midX = (from.x + to.x) / 2
  return `M${from.x},${from.y}C${midX},${from.y} ${midX},${to.y} ${to.x},${to.y}`
}

export function nodeAnchorBottom(box: { x: number; y: number; w: number; h: number }) {
  return { x: box.x + box.w / 2, y: box.y + box.h }
}

export function nodeAnchorTop(box: { x: number; y: number; w: number; h: number }) {
  return { x: box.x + box.w / 2, y: box.y }
}

export function nodeAnchorRight(box: { x: number; y: number; w: number; h: number }) {
  return { x: box.x + box.w, y: box.y + box.h / 2 }
}

export function nodeAnchorLeft(box: { x: number; y: number; w: number; h: number }) {
  return { x: box.x, y: box.y + box.h / 2 }
}

export function appAnchorTop(app: PositionedApp) {
  return { x: app.x + app.w / 2, y: app.y }
}

export function linkPathVertical(
  from: { x: number; y: number },
  to: { x: number; y: number },
): string {
  const midY = (from.y + to.y) / 2
  return `M${from.x},${from.y}C${from.x},${midY} ${to.x},${midY} ${to.x},${to.y}`
}

export function graphMinHeight(
  definition: string,
  alias: string | undefined,
  applications: ConceptApplication[],
  containerWidth = 900,
  parts: ConceptPart[] = [],
): number {
  return layoutConceptGraph(containerWidth, definition, alias, applications, parts).height
}

export function graphMinWidth(containerWidth: number, appCount: number, partCount = 0): number {
  const layout = layoutConceptGraph(
    containerWidth,
    'x'.repeat(180),
    'alias',
    Array.from({ length: appCount }, (_, i) => ({
      id: `a${i}`,
      label: 'App',
      accent: '#6366f1',
      icon: 'search' as const,
    })),
    Array.from({ length: partCount }, (_, i) => ({
      id: `p${i}`,
      title: 'Part',
      definition: 'x'.repeat(80),
    })),
  )
  return layout.width
}
