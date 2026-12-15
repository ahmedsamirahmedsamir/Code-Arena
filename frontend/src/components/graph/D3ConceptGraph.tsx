import { useEffect, useLayoutEffect, useRef } from 'react'
import * as d3 from 'd3'
import type {
  ConceptApplication,
  ConceptAppAnchor,
  ConceptExamples,
  ConceptGraphData,
  ConceptIcon,
  ConceptSimulation,
} from '@/types/concept-graph'
import {
  appAnchorTop,
  appsBlockWidth,
  layoutConceptGraph,
  linkPath,
  linkPathVertical,
  nodeAnchorBottom,
  nodeAnchorLeft,
  nodeAnchorRight,
  nodeAnchorTop,
  APP_LABEL_FONT_PX,
  APP_PAD_LEFT,
  APP_PAD_RIGHT,
  APP_PAD_Y,
  APPS_GROUP_LABEL_H,
  APPS_GROUP_PAD_BOTTOM,
  APPS_GROUP_PAD_X,
  CARD_DEF_SCALE,
  TITLE_BADGE_SCALE,
  TITLE_CONTENT_SCALE,
  TITLE_H,
  TITLE_ICON_SCALE,
  TITLE_SCALE,
  TITLE_W,
} from '@/lib/concept-graph-layout'
import { formatConceptDefinition } from '@/lib/concept-definition-html'

type D3ConceptGraphProps = {
  data: ConceptGraphData
  containerRef: React.RefObject<HTMLDivElement | null>
  activeAppId?: string | null
  simulationActive?: boolean
  examplesActive?: boolean
  onAppSelect?: (app: ConceptApplication) => void
  onSimulationSelect?: () => void
  onExamplesSelect?: () => void
  onAppLayout?: (anchors: ConceptAppAnchor[]) => void
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function trieIconSvg(size: { w: number; h: number } = { w: 56, h: 44 }): string {
  return `<svg width="${size.w}" height="${size.h}" viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="36" cy="8" r="6" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
    <path d="M36 14 L20 28 M36 14 L36 28 M36 14 L52 28" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/>
    <circle cx="20" cy="32" r="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.75"/>
    <circle cx="36" cy="32" r="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.75"/>
    <circle cx="52" cy="32" r="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.75"/>
    <text x="20" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#5b21b6">c</text>
    <text x="36" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#5b21b6">a</text>
    <text x="52" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#5b21b6">t</text>
    <path d="M20 37 L14 48 M36 37 L36 48 M52 37 L58 48" stroke="#a78bfa" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
    <circle cx="14" cy="50" r="4" fill="#ddd6fe" stroke="#8b5cf6" stroke-width="1.5"/>
    <circle cx="36" cy="50" r="4" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="58" cy="50" r="4" fill="#ddd6fe" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="14" y="52.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7" font-weight="700" fill="#6d28d9">r</text>
    <text x="36" y="52.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7" font-weight="700" fill="#854d0e">★</text>
    <text x="58" y="52.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7" font-weight="700" fill="#6d28d9">s</text>
  </svg>`
}

const APP_ICON_INK = '#1e293b'

function appIconSvg(icon: ConceptIcon, size = 18): string {
  const icons: Record<ConceptIcon, string> = {
    trie: trieIconSvg({ w: size + 8, h: Math.round(size * 0.78) }),
    search: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${APP_ICON_INK}" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 L21 21"/></svg>`,
    sparkles: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${APP_ICON_INK}" stroke-width="2" stroke-linecap="round"><path d="M12 3 L13.5 8.5 L19 10 L13.5 11.5 L12 17 L10.5 11.5 L5 10 L10.5 8.5 Z"/><path d="M19 3 L19.8 5.5 L22 6.2 L19.8 7 L19 9.5 L18.2 7 L16 6.2 L18.2 5.5 Z"/></svg>`,
    book: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${APP_ICON_INK}" stroke-width="2" stroke-linecap="round"><path d="M5 4 C5 4 8 3 12 5 C16 3 19 4 19 4 V18 C19 18 16 17 12 19 C8 17 5 18 5 18 Z"/><path d="M12 5 V19"/></svg>`,
    layers: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${APP_ICON_INK}" stroke-width="2" stroke-linecap="round"><path d="M12 3 L21 8 L12 13 L3 8 Z"/><path d="M3 14 L12 19 L21 14"/><path d="M3 10 L12 15 L21 10"/></svg>`,
    tree: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${APP_ICON_INK}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="2.5"/><path d="M12 7.5 L7 13 M12 7.5 L17 13 M7 13 L5 18 M7 13 L9 18 M17 13 L15 18 M17 13 L19 18"/></svg>`,
    code: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${APP_ICON_INK}" stroke-width="2" stroke-linecap="round"><path d="M8 6 L3 12 L8 18"/><path d="M16 6 L21 12 L16 18"/><path d="M14 4 L10 20"/></svg>`,
  }
  return icons[icon]
}

function renderTitleNode(data: ConceptGraphData, active: boolean): string {
  const card = TITLE_SCALE
  const content = TITLE_SCALE * TITLE_CONTENT_SCALE
  const iconW = Math.round(56 * content * TITLE_ICON_SCALE)
  const iconH = Math.round(44 * content * TITLE_ICON_SCALE)
  const pad = Math.round(10 * card)
  const padBottom = Math.round(8 * card)
  const gap = Math.round(4 * card)
  const radius = Math.round(12 * card)
  const titleSize = Math.round(22 * content)
  const badgeSize = Math.round(8 * content * TITLE_BADGE_SCALE)
  const badgePadX = Math.round(6 * content * TITLE_BADGE_SCALE)

  return `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${TITLE_W}px;height:${TITLE_H}px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${gap}px;padding:${pad}px ${pad}px ${padBottom}px;border-radius:${radius}px;background:linear-gradient(155deg,#f5f3ff 0%,#ddd6fe 42%,#c4b5fd 100%);border:1.5px solid rgba(109,40,217,0.22);box-shadow:${active ? '0 8px 24px rgba(91,33,182,0.28), 0 0 0 2px rgba(253,224,71,0.5)' : '0 3px 12px rgba(91,33,182,0.14), inset 0 1px 0 rgba(255,255,255,0.65)'};transition:box-shadow 180ms ease" class="concept-title-inner">
    ${trieIconSvg({ w: iconW, h: iconH })}
    <div style="font-family:var(--font-display);font-size:${titleSize}px;font-weight:700;color:#1e1b4b;line-height:1;letter-spacing:-0.03em">${escapeHtml(data.title)}</div>
    <span style="font-family:var(--font-mono);font-size:${badgeSize}px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#5b21b6;background:rgba(255,255,255,0.7);padding:1px ${badgePadX}px;border-radius:999px;border:1px solid rgba(109,40,217,0.12)">prefix tree</span>
  </div>`
}

function renderDescNode(
  w: number,
  h: number,
  active: boolean,
  content: { title?: string; alias?: string; definition: string },
  compact = false,
): string {
  const defScale = compact ? CARD_DEF_SCALE : 1
  const px = (n: number) => `${Math.round(n * defScale)}px`
  const pad = compact
    ? `${px(8)} ${px(10)} ${px(9)} ${px(10)}`
    : '12px 16px 14px 16px'
  const titleSize = compact ? px(10) : '11px'
  const aliasSize = compact ? px(9) : '10px'
  const bodySize = compact ? px(10) : '12px'
  const lineHeight = compact ? '1.35' : '1.45'
  const titleLine = content.title
    ? `<p style="margin:0 0 ${px(2)};font-family:var(--font-display);font-size:${titleSize};font-weight:700;color:#92400e;line-height:1.1;letter-spacing:0.02em;text-transform:uppercase">${escapeHtml(content.title)}</p>`
    : ''
  const alias = content.alias
    ? `<p style="margin:0 0 ${compact ? px(3) : '4px'};font-family:var(--font-hand);font-size:${aliasSize};color:#b45309;line-height:1.2">${escapeHtml(content.alias)}</p>`
    : ''

  return `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px;box-sizing:border-box;position:relative;padding:${pad};border-radius:${compact ? px(8) : '10px'};background:linear-gradient(165deg,#fffef7 0%,#fef9c3 35%,#ffffff 100%);border:1.5px solid rgba(217,119,6,0.35);border-left:3px solid #f59e0b;box-shadow:${active ? '0 4px 14px rgba(217,119,6,0.16), 0 0 0 2px rgba(253,224,71,0.35)' : '0 2px 8px rgba(217,119,6,0.08), inset 0 1px 0 rgba(255,255,255,0.8)'};pointer-events:none;transition:box-shadow 180ms ease" class="concept-desc-inner">
    ${titleLine}
    ${alias}
    <p style="margin:0;font-family:var(--font-sans);font-size:${bodySize};line-height:${lineHeight};color:#334155">${formatConceptDefinition(content.definition)}</p>
  </div>`
}

function renderAppNode(
  app: ConceptApplication | ConceptSimulation | ConceptExamples,
  w: number,
  h: number,
  active: boolean,
): string {
  const border = active
    ? `1.5px solid ${app.accent};border-top-width:2.5px`
    : '1.5px solid #e2e8f0'
  return `<div xmlns="http://www.w3.org/1999/xhtml" role="presentation" style="width:${w}px;height:${h}px;box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:${APP_PAD_Y}px ${APP_PAD_RIGHT}px ${APP_PAD_Y}px ${APP_PAD_LEFT}px;border-radius:10px;background:${active ? '#ffffff' : 'linear-gradient(180deg,#fafafa,#ffffff)'};border:${border};box-shadow:${active ? `0 4px 12px ${app.accent}35, 0 0 0 1.5px ${app.accent}25` : '0 2px 5px rgba(15,23,42,0.05), inset 0 1px 0 rgba(255,255,255,0.9)'};pointer-events:none;transition:all 180ms ease">
    <span style="flex-shrink:0;display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:7px;background:#f1f5f9">${appIconSvg(app.icon, 18)}</span>
    <span style="min-width:0;flex:1;font-family:var(--font-hand);font-size:${APP_LABEL_FONT_PX}px;font-weight:600;color:#1e293b;line-height:1.2;white-space:nowrap">${escapeHtml(app.label)}</span>
  </div>`
}

export function D3ConceptGraph({
  data,
  containerRef,
  activeAppId = null,
  simulationActive = false,
  examplesActive = false,
  onAppSelect,
  onSimulationSelect,
  onExamplesSelect,
  onAppLayout,
}: D3ConceptGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const activeAppIdRef = useRef(activeAppId)
  const simulationActiveRef = useRef(simulationActive)
  const examplesActiveRef = useRef(examplesActive)
  const onAppSelectRef = useRef(onAppSelect)
  const onSimulationSelectRef = useRef(onSimulationSelect)
  const onExamplesSelectRef = useRef(onExamplesSelect)
  const onAppLayoutRef = useRef(onAppLayout)
  useLayoutEffect(() => {
    activeAppIdRef.current = activeAppId
    simulationActiveRef.current = simulationActive
    examplesActiveRef.current = examplesActive
    onAppSelectRef.current = onAppSelect
    onSimulationSelectRef.current = onSimulationSelect
    onExamplesSelectRef.current = onExamplesSelect
    onAppLayoutRef.current = onAppLayout
  })

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return

    const draw = () => {
      if (!svgRef.current || !containerRef.current) return

      const containerWidth = containerRef.current.clientWidth
      const layout = layoutConceptGraph(
        containerWidth,
        data.definition,
        data.alias,
        data.applications,
        data.parts ?? [],
        data.simulation,
        data.examples,
      )
      const { width, height, title, parts, desc, simulation, examples, apps } = layout
      const cardLeftLayout = (data.parts?.length ?? 0) > 0
      const titleBottom = nodeAnchorBottom(title)
      const descBottom = nodeAnchorBottom(desc)
      const leftPart = cardLeftLayout ? undefined : parts[0]
      const rightPart = cardLeftLayout ? undefined : parts[1]
      const selectedId = activeAppIdRef.current
      const simActive = simulationActiveRef.current
      const exActive = examplesActiveRef.current

      d3.select(svgRef.current).selectAll('*').remove()

      const svg = d3
        .select(svgRef.current!)
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .style('background', 'transparent')

      const g = svg.append('g')

      const appsRowW = appsBlockWidth(apps.length, apps[0]?.w)
      const appsLabelX = apps.length ? apps[0].x + appsRowW / 2 : 0

      if (apps.length > 0) {
        const appsTop = Math.min(...apps.map((a) => a.y))
        const appsBottom = Math.max(...apps.map((a) => a.y + a.h))
        const groupX = apps[0].x - APPS_GROUP_PAD_X
        const groupY = appsTop - APPS_GROUP_LABEL_H
        const groupW = appsRowW + APPS_GROUP_PAD_X * 2
        const groupH = appsBottom - groupY + APPS_GROUP_PAD_BOTTOM
        const groupRx = 14
        const gradientId = `apps-group-fill-${data.id}`

        svg
          .append('defs')
          .append('linearGradient')
          .attr('id', gradientId)
          .attr('x1', '0%')
          .attr('y1', '0%')
          .attr('x2', '0%')
          .attr('y2', '100%')
          .selectAll('stop')
          .data([
            { offset: '0%', color: '#fafbff' },
            { offset: '55%', color: '#f8fafc' },
            { offset: '100%', color: '#f1f5f9' },
          ])
          .enter()
          .append('stop')
          .attr('offset', (d) => d.offset)
          .attr('stop-color', (d) => d.color)

        const appsGroupG = g.append('g').attr('class', 'concept-apps-group').attr('opacity', 0)

        appsGroupG
          .append('rect')
          .attr('x', groupX)
          .attr('y', groupY)
          .attr('width', groupW)
          .attr('height', groupH)
          .attr('rx', groupRx)
          .attr('fill', `url(#${gradientId})`)
          .attr('stroke', 'rgba(100,116,139,0.28)')
          .attr('stroke-width', 1.5)
          .style('filter', 'drop-shadow(0 2px 8px rgba(15,23,42,0.06))')

        const labelText = 'Applications'
        const labelPadX = 12
        const labelW = labelText.length * 6.8 + labelPadX * 2
        const labelH = 20
        const labelCenterY = groupY

        appsGroupG
          .append('rect')
          .attr('x', appsLabelX - labelW / 2)
          .attr('y', labelCenterY - labelH / 2)
          .attr('width', labelW)
          .attr('height', labelH)
          .attr('rx', 8)
          .attr('fill', '#fafbff')
          .attr('stroke', 'rgba(100,116,139,0.28)')
          .attr('stroke-width', 1.5)

        appsGroupG
          .append('text')
          .attr('x', appsLabelX)
          .attr('y', labelCenterY + 4)
          .attr('text-anchor', 'middle')
          .attr('fill', '#64748b')
          .style('font-family', 'var(--font-display)')
          .style('font-size', '11px')
          .style('font-weight', '700')
          .style('letter-spacing', '0.1em')
          .style('text-transform', 'uppercase')
          .text(labelText)

        appsGroupG.transition().duration(450).delay(280).attr('opacity', 1)
      }

      type ConceptLink = {
        id: string
        d: string
        accent: string
        kind: 'title' | 'side' | 'sim' | 'app' | 'examples'
      }

      const sideLinks: ConceptLink[] = []
      if (cardLeftLayout) {
        for (const part of parts) {
          sideLinks.push({
            id: `part-${part.id}-title`,
            d: linkPath(nodeAnchorRight(title), nodeAnchorLeft(part)),
            accent: '#d97706',
            kind: 'side',
          })
        }
      } else {
        if (leftPart) {
          sideLinks.push({
            id: `part-${leftPart.id}-title`,
            d: linkPath(nodeAnchorRight(leftPart), nodeAnchorLeft(title)),
            accent: '#d97706',
            kind: 'side',
          })
        }
        if (rightPart) {
          sideLinks.push({
            id: `part-${rightPart.id}-title`,
            d: linkPath(nodeAnchorLeft(rightPart), nodeAnchorRight(title)),
            accent: '#d97706',
            kind: 'side',
          })
        }
      }

      const links: ConceptLink[] = [
        ...(cardLeftLayout
          ? []
          : [
              {
                id: 'title-desc',
                d: linkPathVertical(titleBottom, nodeAnchorTop(desc)),
                accent: '#7c3aed',
                kind: 'title' as const,
              },
            ]),
        ...sideLinks,
        ...(examples
          ? [
              {
                id: examples.id,
                d: linkPathVertical(titleBottom, appAnchorTop(examples)),
                accent: examples.accent,
                kind: 'examples' as const,
              },
            ]
          : simulation
            ? [
                {
                  id: simulation.id,
                  d: linkPathVertical(titleBottom, appAnchorTop(simulation)),
                  accent: simulation.accent,
                  kind: 'sim' as const,
                },
              ]
            : []),
        ...(examples && simulation
          ? [
              {
                id: `${examples.id}-${simulation.id}`,
                d: linkPathVertical(nodeAnchorBottom(examples), appAnchorTop(simulation)),
                accent: simulation.accent,
                kind: 'sim' as const,
              },
            ]
          : []),
        ...apps.map((app) => ({
          id: app.id,
          d: linkPathVertical(descBottom, appAnchorTop(app)),
          accent: app.accent,
          kind: 'app' as const,
        })),
      ]

      const linkG = g.append('g').attr('class', 'concept-links')
      const linkPaths = linkG
        .selectAll('path')
        .data(links)
        .enter()
        .append('path')
        .attr('data-link-id', (d) => d.id)
        .attr('d', (d) => d.d)
        .attr('fill', 'none')
        .attr('stroke', (d) => d.accent)
        .attr('stroke-width', (d) =>
          d.id === selectedId || (d.kind === 'sim' && simActive) || (d.kind === 'examples' && exActive)
            ? 3
            : d.kind === 'title'
              ? 2.5
              : 1.75,
        )
        .attr('stroke-opacity', (d) =>
          d.id === selectedId || (d.kind === 'sim' && simActive) || (d.kind === 'examples' && exActive)
            ? 0.9
            : d.kind === 'title'
              ? 0.5
              : d.kind === 'side'
                ? 0.5
                : 0.4,
        )
        .attr('stroke-linecap', 'round')
        .attr('stroke-dasharray', (d) => (d.kind === 'title' ? 'none' : d.kind === 'side' ? '5 4' : '6 4'))

      linkPaths
        .filter((d) => d.kind === 'app' || d.kind === 'examples')
        .attr('stroke-dasharray', function () {
          const len = (this as SVGPathElement).getTotalLength()
          return `${len} ${len}`
        })
        .attr('stroke-dashoffset', function () {
          return (this as SVGPathElement).getTotalLength()
        })
        .transition()
        .duration(650)
        .delay((_, i) => 300 + i * 90)
        .attr('stroke-dashoffset', 0)
        .on('end', function () {
          d3.select(this).attr('stroke-dasharray', '6 4').attr('stroke-dashoffset', 0)
        })

      g.append('g')
        .attr('class', 'concept-title')
        .attr('transform', `translate(${title.x},${title.y})`)
        .each(function () {
          const titleG = d3.select(this)
          titleG
            .append('foreignObject')
            .attr('width', TITLE_W)
            .attr('height', TITLE_H)
            .attr('opacity', 0)
            .style('pointer-events', 'none')
            .html(() => renderTitleNode(data, simActive))
            .transition()
            .duration(450)
            .attr('opacity', 1)

          titleG
            .append('rect')
            .attr('class', 'concept-title-hit')
            .attr('width', TITLE_W)
            .attr('height', TITLE_H)
            .attr('rx', Math.round(12 * TITLE_SCALE))
            .attr('fill', 'transparent')
            .style('cursor', 'pointer')
        })

      const partG = g
        .append('g')
        .attr('class', 'concept-parts')
        .selectAll('g')
        .data(parts)
        .enter()
        .append('g')
        .attr('class', 'concept-part')
        .attr('data-part-id', (d) => d.id)
        .attr('opacity', 0)

      partG
        .append('foreignObject')
        .attr('x', (d) => d.x)
        .attr('y', (d) => d.y)
        .attr('width', (d) => d.w)
        .attr('height', (d) => d.h)
        .style('pointer-events', 'none')
        .html((d) =>
          renderDescNode(
            d.w,
            d.h,
            selectedId === d.id,
            {
              title: d.id === 'main' ? undefined : d.title,
              alias: d.alias,
              definition: d.definition,
            },
            cardLeftLayout,
          ),
        )

      partG
        .append('rect')
        .attr('class', 'concept-part-hit')
        .attr('x', (d) => d.x)
        .attr('y', (d) => d.y)
        .attr('width', (d) => d.w)
        .attr('height', (d) => d.h)
        .attr('rx', 10)
        .attr('fill', 'transparent')
        .style('cursor', 'default')

      partG.transition().duration(450).delay((_, i) => 120 + i * 70).attr('opacity', 1)

      if (desc.h > 0) {
        g.append('foreignObject')
          .attr('class', 'concept-desc')
          .attr('x', desc.x)
          .attr('y', desc.y)
          .attr('width', desc.w)
          .attr('height', desc.h)
          .attr('opacity', 0)
          .style('pointer-events', 'none')
          .html(() =>
            renderDescNode(desc.w, desc.h, selectedId === 'desc', {
              title: parts.length > 0 ? data.title : undefined,
              alias: data.alias,
              definition: data.definition,
            }),
          )
          .transition()
          .duration(500)
          .delay(120 + parts.length * 70)
          .attr('opacity', 1)
      }

      const appG = g
        .append('g')
        .attr('class', 'concept-apps')
        .selectAll('g')
        .data(apps)
        .enter()
        .append('g')
        .attr('data-app-id', (d) => d.id)
        .attr('transform', (d) => `translate(${d.x},${d.y})`)
        .attr('opacity', 0)

      appG.each(function (d) {
        const node = d3.select(this)
        node
          .append('foreignObject')
          .attr('width', d.w)
          .attr('height', d.h)
          .style('pointer-events', 'none')
          .html(renderAppNode(d, d.w, d.h, selectedId === d.id))

        node
          .append('rect')
          .attr('class', 'concept-app-hit')
          .attr('width', d.w)
          .attr('height', d.h)
          .attr('rx', 10)
          .attr('fill', 'transparent')
          .style('cursor', 'pointer')
      })

      appG
        .transition()
        .duration(400)
        .delay((_, i) => 380 + i * 80)
        .attr('opacity', 1)

      if (simulation) {
        const simG = g
          .append('g')
          .attr('class', 'concept-simulation')
          .attr('data-sim-id', simulation.id)
          .attr('transform', `translate(${simulation.x},${simulation.y})`)
          .attr('opacity', 0)

        simG
          .append('foreignObject')
          .attr('width', simulation.w)
          .attr('height', simulation.h)
          .style('pointer-events', 'none')
          .html(renderAppNode(simulation, simulation.w, simulation.h, simActive))

        simG
          .append('rect')
          .attr('class', 'concept-sim-hit')
          .attr('width', simulation.w)
          .attr('height', simulation.h)
          .attr('rx', 10)
          .attr('fill', 'transparent')
          .style('cursor', 'pointer')

        simG.transition().duration(400).delay(320).attr('opacity', 1)
      }

      if (examples) {
        const exG = g
          .append('g')
          .attr('class', 'concept-examples')
          .attr('data-examples-id', examples.id)
          .attr('transform', `translate(${examples.x},${examples.y})`)
          .attr('opacity', 0)

        exG
          .append('foreignObject')
          .attr('width', examples.w)
          .attr('height', examples.h)
          .style('pointer-events', 'none')
          .html(renderAppNode(examples, examples.w, examples.h, exActive))

        exG
          .append('rect')
          .attr('class', 'concept-examples-hit')
          .attr('width', examples.w)
          .attr('height', examples.h)
          .attr('rx', 10)
          .attr('fill', 'transparent')
          .style('cursor', 'pointer')

        exG
          .transition()
          .duration(400)
          .delay(380 + apps.length * 80)
          .attr('opacity', 1)
      }

      const setHover = (id: string | null) => {
        linkG.selectAll('path[data-link-id]').each(function (linkData) {
          const link = linkData as ConceptLink
          const el = d3.select(this)
          const selected = selectedId === link.id || (link.kind === 'sim' && simActive) || (link.kind === 'examples' && exActive)
          const hover =
            id === link.id ||
            (id === 'desc' && link.id === 'title-desc') ||
            (id != null && link.id === `part-${id}-title`) ||
            (id === 'title' && (link.kind === 'title' || link.kind === 'side' || link.kind === 'sim'))
          const on = selected || hover
          const dim = (selectedId !== null || simActive || exActive || id !== null) && !on
          el.attr('stroke-width', on ? 3 : link.kind === 'title' ? 2.5 : 1.75).attr(
            'stroke-opacity',
            dim ? 0.15 : on ? 0.9 : link.kind === 'title' ? 0.5 : link.kind === 'side' ? 0.5 : 0.4,
          )
        })

        partG.selectAll('foreignObject').html(function (partData) {
          const part = partData as (typeof parts)[0]
          return renderDescNode(
            part.w,
            part.h,
            selectedId === part.id || id === part.id,
            {
              title: part.id === 'main' ? undefined : part.title,
              alias: part.alias,
              definition: part.definition,
            },
            cardLeftLayout,
          )
        })

        appG.selectAll('foreignObject').html(function (appData) {
          const app = appData as (typeof apps)[0]
          return renderAppNode(app, app.w, app.h, selectedId === app.id)
        })

        g.select('.concept-title foreignObject').html(() =>
          renderTitleNode(data, simActive || id === 'title'),
        )

        if (simulation) {
          g.select('.concept-simulation foreignObject').html(() =>
            renderAppNode(simulation, simulation.w, simulation.h, simActive),
          )
        }

        if (examples) {
          g.select('.concept-examples foreignObject').html(() =>
            renderAppNode(examples, examples.w, examples.h, exActive),
          )
        }
        if (desc.h > 0) {
          g.select('.concept-desc foreignObject').html(() =>
            renderDescNode(desc.w, desc.h, id === 'desc', {
              title: parts.length > 0 ? data.title : undefined,
              alias: data.alias,
              definition: data.definition,
            }),
          )
        }
      }

      appG
        .selectAll('rect.concept-app-hit')
        .on('click', (event, d) => {
          event.stopPropagation()
          onAppSelectRef.current?.(d as ConceptApplication)
        })
        .on('mouseenter', (_, d) => setHover((d as ConceptApplication).id))
        .on('mouseleave', () => setHover(null))

      g.select('.concept-title rect.concept-title-hit')
        .on('click', (event) => {
          event.stopPropagation()
          onSimulationSelectRef.current?.()
        })
        .on('mouseenter', () => setHover('title'))
        .on('mouseleave', () => setHover(null))

      g.select('.concept-simulation rect.concept-sim-hit')
        .on('click', (event) => {
          event.stopPropagation()
          onSimulationSelectRef.current?.()
        })
        .on('mouseenter', () => setHover(simulation?.id ?? 'title'))
        .on('mouseleave', () => setHover(null))

      g.select('.concept-examples rect.concept-examples-hit')
        .on('click', (event) => {
          event.stopPropagation()
          onExamplesSelectRef.current?.()
        })
        .on('mouseenter', () => setHover(examples?.id ?? null))
        .on('mouseleave', () => setHover(null))

      partG
        .on('mouseenter', (_, d) => setHover(d.id))
        .on('mouseleave', () => setHover(null))

      if (desc.h > 0) {
        g.select('.concept-desc')
          .on('mouseenter', () => setHover('desc'))
          .on('mouseleave', () => setHover(null))
      }

      onAppLayoutRef.current?.(
        apps.map((app) => ({
          id: app.id,
          accent: app.accent,
          pct: ((app.x + app.w / 2) / width) * 100,
        })),
      )
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [data, containerRef, activeAppId, simulationActive, examplesActive])

  return (
    <svg
      ref={svgRef}
      className="block h-full w-full bg-transparent"
      role="img"
      aria-label={`${data.title} definition concept graph`}
    />
  )
}
