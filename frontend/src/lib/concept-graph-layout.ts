import type { ConceptApplication, ConceptExamples, ConceptPart, ConceptSimulation } from '@/types/concept-graph'

export const SIM_APPS_GAP = 24

export const TITLE_SCALE = 1.3
/** Scales trie title text inside the title card (not the card box). */
export const TITLE_CONTENT_SCALE = 1.4
/** Extra scale on the trie diagram inside the title card. */
export const TITLE_ICON_SCALE = 1.3
/** Scale on the "prefix tree" badge (0.8 = 20% smaller). */
export const TITLE_BADGE_SCALE = 0.8
export const TITLE_W = Math.round(118 * TITLE_SCALE)
export const TITLE_H = Math.round(128 * TITLE_SCALE)
export const SIDE_DESC_MAX_W = 268
export const SIDE_DESC_MIN_W = 200
export const MAIN_DESC_MAX_W = 624
export const MAIN_DESC_MIN_W = 390
export const DESC_PAD_X = 12
export const DESC_PAD_Y = 10
export const APP_W_MIN = 148
/** @deprecated use bottomRowNodeWidth — kept for tests and fallbacks */
export const APP_W = APP_W_MIN
export const APP_H_MIN = 46
export const APP_PAD_LEFT = 18
export const APP_PAD_RIGHT = 10
/** @deprecated use APP_PAD_LEFT + APP_PAD_RIGHT */
export const APP_PAD_X = APP_PAD_LEFT
export const APP_PAD_Y = 8
export const APP_ICON_BOX = 28
export const APP_LABEL_FONT_PX = 17
export const APP_LABEL_CHAR_W = 10.4
export const APP_LABEL_LINE_H = 21
export const APP_INNER_GAP = 8
export const APP_GAP = 8
export const ROW_GAP = 12
export const APPS_LABEL_GAP = 22
export const APPS_GROUP_PAD_X = 18
export const APPS_GROUP_PAD_BOTTOM = 14
export const APPS_GROUP_LABEL_H = 22
/** Extra rightward shift for the application button row (card-left layout). */
export const APP_ROW_SHIFT_RIGHT = 72
/** Keep sim/examples column from extending left of the title hub when cards are wider. */
export const SIM_COLUMN_PAD_LEFT = 0
export const PART_TITLE_H = 14
export const GRAPH_V_PAD = 0
export const GRAPH_PAD_LEFT = 20
/** @deprecated use GRAPH_PAD_LEFT */
export const GRAPH_H_MARGIN = GRAPH_PAD_LEFT
export const HUB_GAP = 14
/** Extra inset for the stacked definition column (right of the title card). */
export const DEF_COLUMN_OFFSET = 16
export const TITLE_DESC_GAP = 10
export const DEF_STACK_GAP = 5
/** Stacked definition cards — 4× title width, plus layout scale. */
export const CARD_DEF_SCALE = 1.3
export const CARD_DEF_W = Math.round(TITLE_W * 4 * CARD_DEF_SCALE)

export function sideDescWidth(containerWidth: number): number {
  const available = containerWidth - TITLE_W - HUB_GAP * 2 - GRAPH_PAD_LEFT
  return Math.min(SIDE_DESC_MAX_W, Math.max(SIDE_DESC_MIN_W, Math.floor(available / 2)))
}

export function mainDescWidth(containerWidth: number): number {
  return Math.min(MAIN_DESC_MAX_W, Math.max(MAIN_DESC_MIN_W, containerWidth * 0.52))
}

export function descCharsPerLine(width: number): number {
  return Math.max(24, Math.floor((width - 32 - 14) / 6.5))
}

export function descHeight(
  definition: string,
  alias: string | undefined,
  width: number,
  withTitle = false,
): number {
  const charsPerLine = descCharsPerLine(width)
  const lines = Math.max(1, Math.ceil(definition.length / charsPerLine))
  return (
    DESC_PAD_Y * 2 +
    (withTitle ? PART_TITLE_H + 2 : 0) +
    (alias ? 14 : 0) +
    lines * 15 +
    4
  )
}

export function appTextAreaWidth(nodeWidth = APP_W_MIN): number {
  return nodeWidth - APP_PAD_LEFT - APP_PAD_RIGHT - APP_ICON_BOX - APP_INNER_GAP
}

/** Width for one application / simulation card from its label. */
export function appNodeWidth(app: { label: string; hook?: string }): number {
  const textW = app.label.length * APP_LABEL_CHAR_W
  return Math.ceil(
    Math.max(APP_W_MIN, APP_PAD_LEFT + APP_PAD_RIGHT + APP_ICON_BOX + APP_INNER_GAP + textW + 8),
  )
}

/** Shared width for the whole simulation + applications + examples row. */
export function bottomRowNodeWidth(
  applications: ConceptApplication[],
  simulation?: ConceptSimulation,
  examples?: ConceptExamples,
): number {
  const nodes = [
    ...applications,
    ...(simulation ? [simulation] : []),
    ...(examples ? [examples] : []),
  ]
  if (nodes.length === 0) return APP_W_MIN
  return Math.max(...nodes.map(appNodeWidth))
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

export function appHeight(app: { label: string; hook?: string }, nodeWidth = APP_W_MIN): number {
  const charsPerLine = Math.max(6, Math.floor(appTextAreaWidth(nodeWidth) / APP_LABEL_CHAR_W))
  const labelLines = textLineCount(app.label, charsPerLine)
  const textBlockH = labelLines * APP_LABEL_LINE_H
  return Math.max(APP_H_MIN, APP_PAD_Y * 2 + Math.max(APP_ICON_BOX, textBlockH))
}

export function appsBlockHeight(
  applications: ConceptApplication[],
  nodeWidth = APP_W_MIN,
): number {
  if (applications.length === 0) return 0
  return Math.max(...applications.map((app) => appHeight(app, nodeWidth)))
}

export function appsBlockWidth(count: number, nodeWidth = APP_W_MIN): number {
  if (count === 0) return 0
  return count * nodeWidth + (count - 1) * APP_GAP
}

export type PositionedApp = ConceptApplication & { x: number; y: number; w: number; h: number }

export type PositionedSimulation = ConceptSimulation & { x: number; y: number; w: number; h: number }

export type PositionedExamples = ConceptExamples & { x: number; y: number; w: number; h: number }

export type PositionedPart = ConceptPart & { x: number; y: number; w: number; h: number }

export interface ConceptLayout {
  width: number
  height: number
  title: { x: number; y: number; w: number; h: number }
  parts: PositionedPart[]
  desc: { x: number; y: number; w: number; h: number }
  simulation?: PositionedSimulation
  examples?: PositionedExamples
  apps: PositionedApp[]
}

export function partDescHeight(part: ConceptPart, width: number): number {
  return PART_TITLE_H + descHeight(part.definition, part.alias, width)
}

export function compactDescCharsPerLine(width: number): number {
  return Math.max(12, Math.floor((width - 20 - 10) / 5.5))
}

export function compactDescHeight(
  definition: string,
  alias: string | undefined,
  width: number,
  withTitle = false,
): number {
  const charsPerLine = compactDescCharsPerLine(width)
  const lines = Math.max(1, Math.ceil(definition.length / charsPerLine))
  const s = CARD_DEF_SCALE
  return (
    Math.round(16 * s) +
    (withTitle ? Math.round(14 * s) : 0) +
    (alias ? Math.round(12 * s) : 0) +
    lines * Math.round(13 * s) +
    2
  )
}

export function compactPartDescHeight(part: ConceptPart, width: number): number {
  return compactDescHeight(part.definition, part.alias, width, true)
}

type StackedDef = ConceptPart & { compact?: boolean }

function buildStackedDefs(
  definition: string,
  alias: string | undefined,
  parts: ConceptPart[],
): StackedDef[] {
  return [
    { id: 'main', title: '', alias, definition, compact: true },
    ...parts.map((part) => ({ ...part, compact: true })),
  ]
}

/** Card-left hub: title card on the left, stacked defs on the right (card width), apps bottom. */
export function layoutConceptGraph(
  containerWidth: number,
  definition: string,
  alias: string | undefined,
  applications: ConceptApplication[],
  parts: ConceptPart[] = [],
  simulation?: ConceptSimulation,
  examples?: ConceptExamples,
): ConceptLayout {
  const useCardLeftLayout = parts.length > 0
  const sideW = sideDescWidth(containerWidth)
  const mainW = mainDescWidth(containerWidth)
  const nodeW = bottomRowNodeWidth(applications, simulation, examples)
  const appsH = appsBlockHeight(applications, nodeW)
  const appsW = appsBlockWidth(applications.length, nodeW)
  const simColumnW = simulation || examples ? nodeW : 0
  const gapBeforeApps = simColumnW > 0 && applications.length > 0 ? SIM_APPS_GAP : 0
  const rowW = simColumnW + gapBeforeApps + appsW
  const simStackGap = APP_GAP
  const examplesH = examples ? appHeight(examples, nodeW) : 0
  const simulationH = simulation ? appHeight(simulation, nodeW) : 0
  const simStackH =
    examples && simulation
      ? examplesH + simStackGap + simulationH
      : examples
        ? examplesH
        : simulation
          ? simulationH
          : 0

  let hubRowH: number
  let positionedParts: PositionedPart[] = []
  let mainH: number
  let descY: number
  let descX: number
  let titleX: number
  let titleY: number
  let hubContentW: number

  const hubY = GRAPH_V_PAD

  if (useCardLeftLayout) {
    const stacked = buildStackedDefs(definition, alias, parts)
    const defHeights = stacked.map((item) =>
      item.id === 'main'
        ? compactDescHeight(item.definition, item.alias, CARD_DEF_W, false)
        : compactPartDescHeight(item, CARD_DEF_W),
    )
    const stackH =
      defHeights.reduce((sum, h) => sum + h, 0) + (stacked.length - 1) * DEF_STACK_GAP
    hubRowH = Math.max(TITLE_H, stackH)
    hubContentW = TITLE_W + HUB_GAP + DEF_COLUMN_OFFSET + CARD_DEF_W

    let defY = hubY + (hubRowH - stackH) / 2
    positionedParts = stacked.map((item, index) => {
      const h = defHeights[index]
      const positioned = {
        ...item,
        x: 0,
        y: defY,
        w: CARD_DEF_W,
        h,
      }
      defY += h + DEF_STACK_GAP
      return positioned
    })

    mainH = 0
    descY = hubY + hubRowH
    titleX = 0
    titleY = hubY + (hubRowH - TITLE_H) / 2
    descX = 0
  } else {
    const leftPart = parts[0]
    const rightPart = parts[1]
    const leftH = leftPart ? partDescHeight(leftPart, sideW) : 0
    const rightH = rightPart ? partDescHeight(rightPart, sideW) : 0
    mainH = descHeight(definition, alias, mainW, false)
    hubRowH = Math.max(TITLE_H, leftH, rightH, mainH)
    hubContentW =
      (leftPart ? sideW + HUB_GAP : 0) + TITLE_W + (rightPart ? HUB_GAP + sideW : 0)

    const widthForCenter = Math.max(containerWidth, hubContentW + GRAPH_PAD_LEFT)
    const centerX = widthForCenter / 2
    titleX = centerX - TITLE_W / 2
    titleY = hubY + (hubRowH - TITLE_H) / 2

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

    descY = hubY + hubRowH + TITLE_DESC_GAP
    descX = centerX - mainW / 2
  }

  let width = Math.max(
    containerWidth,
    hubContentW + GRAPH_PAD_LEFT,
    rowW + GRAPH_PAD_LEFT,
    useCardLeftLayout ? 0 : mainW + GRAPH_PAD_LEFT,
  )
  const centerX = width / 2

  if (useCardLeftLayout) {
    const hubStartX = GRAPH_PAD_LEFT
    titleX = hubStartX
    titleY = hubY + (hubRowH - TITLE_H) / 2
    const defColumnX = hubStartX + TITLE_W + HUB_GAP + DEF_COLUMN_OFFSET
    descX = defColumnX
    positionedParts = positionedParts.map((part) => ({
      ...part,
      x: defColumnX,
    }))
  } else if (positionedParts.length === 0) {
    titleX = centerX - TITLE_W / 2
    titleY = hubY + (hubRowH - TITLE_H) / 2
  }

  const appsY = descY + mainH + ROW_GAP + APPS_LABEL_GAP
  const rowH = Math.max(appsH, simStackH)
  const height = appsY + rowH + GRAPH_V_PAD
  const rowStartX = Math.max(GRAPH_PAD_LEFT, centerX - rowW / 2)
  const titleCenterX = titleX + TITLE_W / 2
  const simColumnX =
    useCardLeftLayout && simColumnW > 0
      ? Math.max(titleX + SIM_COLUMN_PAD_LEFT, titleCenterX - nodeW / 2)
      : rowStartX
  const appsMinX = simColumnX + simColumnW + gapBeforeApps
  const appsStartX =
    useCardLeftLayout && appsW > 0
      ? Math.max(appsMinX, centerX - appsW / 2 + APP_ROW_SHIFT_RIGHT)
      : appsMinX
  const rowContentRight = appsStartX + appsW
  const simStackY = appsY + (rowH - simStackH) / 2

  const positionedExamples = examples
    ? {
        ...examples,
        x: simColumnX,
        y: simStackY,
        w: nodeW,
        h: examplesH,
      }
    : undefined

  const positionedSimulation = simulation
    ? {
        ...simulation,
        x: simColumnX,
        y: examples ? simStackY + examplesH + simStackGap : simStackY + (rowH - simulationH) / 2,
        w: nodeW,
        h: simulationH,
      }
    : undefined

  width = Math.max(width, rowContentRight, simColumnX + simColumnW)

  return {
    width,
    height,
    title: { x: titleX, y: titleY, w: TITLE_W, h: TITLE_H },
    parts: positionedParts,
    desc: { x: descX, y: descY, w: useCardLeftLayout ? CARD_DEF_W : mainW, h: mainH },
    simulation: positionedSimulation,
    examples: positionedExamples,
    apps: applications.map((app, i) => ({
      ...app,
      x: appsStartX + i * (nodeW + APP_GAP),
      y: appsY + (rowH - appHeight(app, nodeW)) / 2,
      w: nodeW,
      h: appHeight(app, nodeW),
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

export function appAnchorTop(app: { x: number; y: number; w: number }) {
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
  simulation?: ConceptSimulation,
  examples?: ConceptExamples,
): number {
  return layoutConceptGraph(containerWidth, definition, alias, applications, parts, simulation, examples).height
}

export function graphMinWidth(
  containerWidth: number,
  appCount: number,
  partCount = 0,
  hasSimulation = false,
  hasExamples = false,
): number {
  const layout = layoutConceptGraph(
    containerWidth,
    'x'.repeat(180),
    'alias',
    Array.from({ length: appCount }, (_, i) => ({
      id: `a${i}`,
      label: 'App',
      accent: '#6366f1',
      icon: 'search' as const,
      view: 'autocomplete' as const,
    })),
    Array.from({ length: partCount }, (_, i) => ({
      id: `p${i}`,
      title: 'Part',
      definition: 'x'.repeat(80),
    })),
    hasSimulation
      ? { id: 'sim', label: 'Live trie', accent: '#7c3aed', icon: 'tree' as const }
      : undefined,
    hasExamples
      ? { id: 'examples', label: 'Examples', accent: '#0ea5e9', icon: 'code' as const }
      : undefined,
  )
  return layout.width
}
