import type { ConceptAppAnchor } from '@/types/concept-graph'

type ApplicationFlowConnectorProps = {
  anchors: ConceptAppAnchor[]
  activeId: string | null
}

export function ApplicationFlowConnector({ anchors, activeId }: ApplicationFlowConnectorProps) {
  if (anchors.length === 0) return null

  const active = anchors.find((a) => a.id === activeId)

  return (
    <div
      className="relative h-6 w-full shrink-0"
      aria-hidden
    >
      <div className="absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      {anchors.map((anchor) => {
        const on = anchor.id === activeId
        return (
          <div
            key={anchor.id}
            className="absolute top-0 flex -translate-x-1/2 flex-col items-center transition-all duration-300"
            style={{ left: `${anchor.pct}%` }}
          >
            <div
              className={`h-3 w-px transition-colors duration-300 ${
                on ? 'bg-gradient-to-b from-violet-400 to-violet-500' : 'bg-slate-200/80'
              }`}
            />
            <div
              className={`mt-0.5 rounded-full transition-all duration-300 ${
                on ? 'h-2 w-2 shadow-[0_0_0_3px_rgba(139,92,246,0.25)]' : 'h-1.5 w-1.5 opacity-60'
              }`}
              style={{ backgroundColor: on ? anchor.accent : '#cbd5e1' }}
            />
          </div>
        )
      })}
      {active && (
        <div
          className="pointer-events-none absolute top-3 h-[calc(100%-0.75rem)] w-px -translate-x-1/2 bg-gradient-to-b from-violet-400/70 via-violet-300/40 to-transparent transition-all duration-500"
          style={{ left: `${active.pct}%` }}
        />
      )}
    </div>
  )
}
