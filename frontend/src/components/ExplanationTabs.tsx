import { useEffect, useState } from 'react'
import { BookOpen, Briefcase, Lightbulb, Users } from 'lucide-react'
import type { Explanations, ExplanationKind } from '@/types/curriculum'
import { ContentGraphView } from '@/components/ContentGraphView'
import { graphHasContent } from '@/lib/content-graph'
import { SketchBox } from '@/components/sketch'
import { WiredSketchButton } from '@/components/wired'

const tabs: { id: ExplanationKind; label: string; icon: typeof Lightbulb }[] = [
  { id: 'concept', label: 'Concept', icon: Lightbulb },
  { id: 'grownup', label: 'Grown-up', icon: Users },
  { id: 'kids', label: 'Kids', icon: BookOpen },
  { id: 'scenario', label: 'Scenario', icon: Briefcase },
]

export function ExplanationTabs({ explanations }: { explanations: Explanations }) {
  const available = tabs.filter((t) => graphHasContent(explanations[t.id]))
  const [active, setActive] = useState<ExplanationKind>(available[0]?.id ?? 'concept')

  useEffect(() => {
    const first = available[0]?.id
    if (first && !graphHasContent(explanations[active])) {
      setActive(first)
    }
  }, [explanations, active, available])

  if (available.length === 0) {
    return (
      <SketchBox fill="#f8fafc" stroke="#94a3b8" seed={90} padding="2rem">
        <p className="text-center text-sm text-slate-500">
          No explanation graphs yet — add nodes & edges in{' '}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs">frontend/src/content/curriculum.ts</code>
        </p>
      </SketchBox>
    )
  }

  const activeTab = available.find((t) => t.id === active) ?? available[0]
  const ActiveIcon = activeTab.icon
  const graph = explanations[active]!

  return (
    <SketchBox fill="#ffffff" stroke="#334155" seed={91} padding="0.75rem">
      <div className="flex flex-wrap gap-2 border-b-2 border-dashed border-slate-200 pb-3">
        {available.map(({ id, label, icon: Icon }) => (
          <WiredSketchButton
            key={id}
            elevation={active === id ? 3 : 1}
            className="font-hand"
            onClick={() => setActive(id)}
          >
            <span className="inline-flex items-center gap-1.5 px-1 text-sm font-bold">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </span>
          </WiredSketchButton>
        ))}
      </div>
      <div className="pt-4">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
          <ActiveIcon className="h-3.5 w-3.5" />
          <span className="font-hand font-bold">{activeTab.label}</span>
          <span className="text-slate-400">
            · {graph.nodes.length} nodes · {graph.edges.length} edges
          </span>
        </div>
        <ContentGraphView graph={graph} />
      </div>
    </SketchBox>
  )
}
