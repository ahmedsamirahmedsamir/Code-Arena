import type { TrieApplication } from '@/content/data-structures'
import { useApplicationPanelData } from '@/components/applications/useApplicationPanelData'

function FlowStep({ n, text, active }: { n: number; text: string; active?: boolean }) {
  return (
    <li
      className={`flex items-start gap-2 rounded-md px-2 py-1.5 text-xs ${
        active ? 'bg-violet-100 font-medium text-violet-900' : 'text-slate-600'
      }`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
          active ? 'bg-violet-600 text-white' : 'bg-slate-200 text-slate-600'
        }`}
      >
        {n}
      </span>
      {text}
    </li>
  )
}

type ApplicationSidebarProps = {
  app: TrieApplication
  liveWords?: string[]
  liveQuery?: string
}

export function ApplicationSidebar({ app, liveWords, liveQuery }: ApplicationSidebarProps) {
  const { resolved, suggestions, flowSteps, queryDisplay } = useApplicationPanelData(
    app,
    liveWords,
    liveQuery,
  )

  return (
    <div className="flex flex-col gap-3 overflow-y-auto">
      <div>
        <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">
          {resolved.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{resolved.summary}</p>
        <p className="mt-2 font-hand text-[11px] text-slate-400">{resolved.scenario}</p>
        {resolved.id === 'autocomplete' && liveWords && liveWords.length > 0 && (
          <p className="mt-2 rounded-md bg-violet-50 px-2 py-1 font-mono text-[10px] text-violet-800">
            Dictionary: {liveWords.join(', ')}
          </p>
        )}
      </div>

      <div className="rounded-lg border border-slate-200 bg-violet-50/50 px-3 py-2">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-violet-700">
          {resolved.inputLabel}
        </p>
        <p className="mt-1 font-mono text-base font-semibold text-slate-900">{queryDisplay}</p>
        <p className="mt-1 font-mono text-[11px] text-violet-800">{resolved.demoResult}</p>
      </div>

      <ol className="space-y-1">
        {flowSteps.map((step, i) => (
          <FlowStep key={i} n={i + 1} text={step.text} active={step.active} />
        ))}
      </ol>

      {(resolved.id === 'autocomplete' || resolved.id === 'contact-search') && suggestions.length > 0 && (
        <div className="rounded-md border border-dashed border-slate-200 p-2">
          <p className="text-[10px] font-semibold uppercase text-slate-500">Suggestions</p>
          <ul className="mt-1 flex flex-wrap gap-1">
            {suggestions.map((w) => (
              <li
                key={w}
                className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] text-slate-800 ring-1 ring-slate-200"
              >
                {w}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
