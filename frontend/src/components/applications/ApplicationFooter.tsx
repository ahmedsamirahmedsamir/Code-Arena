import type { LucideIcon } from 'lucide-react'
import { Contact, GitBranch, Network, SpellCheck, Sparkles } from 'lucide-react'
import { TRIE_APPLICATIONS, type TrieApplication } from '@/content/data-structures'
import type { GraphMainView, TrieApplicationId } from '@/types/trie'

export type { GraphMainView } from '@/types/trie'

const APP_STYLE: Record<
  TrieApplicationId,
  { icon: LucideIcon; iconBg: string; iconColor: string; activeRing: string }
> = {
  autocomplete: {
    icon: Sparkles,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-700',
    activeRing: 'ring-amber-400/50',
  },
  'spell-check': {
    icon: SpellCheck,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
    activeRing: 'ring-emerald-400/50',
  },
  'ip-routing': {
    icon: Network,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-700',
    activeRing: 'ring-sky-400/50',
  },
  'contact-search': {
    icon: Contact,
    iconBg: 'bg-fuchsia-100',
    iconColor: 'text-fuchsia-700',
    activeRing: 'ring-fuchsia-400/50',
  },
}

type ApplicationViewSwitcherProps = {
  activeView: GraphMainView
  onSelect: (view: GraphMainView) => void
}

function AppTab({
  app,
  selected,
  onSelect,
}: {
  app: TrieApplication
  selected: boolean
  onSelect: () => void
}) {
  const { icon: Icon, iconBg, iconColor, activeRing } = APP_STYLE[app.id]
  const scenarioBits = app.scenario.split('·').map((s) => s.trim())

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className={`group flex min-w-[9.5rem] max-w-[11rem] shrink-0 flex-col rounded-lg border px-2 py-1.5 text-left transition-all sm:min-w-[10.5rem] ${
        selected
          ? `border-violet-400 bg-violet-50/90 shadow-sm ring-2 ${activeRing}`
          : 'border-slate-200/90 bg-white hover:border-violet-200 hover:bg-violet-50/40'
      }`}
    >
      <span className="flex items-start gap-2">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${iconBg} ${iconColor} transition-transform group-hover:scale-105`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-semibold leading-tight text-slate-900">
            {app.title}
          </span>
          <span className="mt-0.5 block text-[9px] leading-snug text-slate-500">{app.hook}</span>
        </span>
      </span>
      <span className="mt-1.5 truncate text-[9px] font-medium text-slate-400">{scenarioBits[0]}</span>
    </button>
  )
}

export function ApplicationViewSwitcher({ activeView, onSelect }: ApplicationViewSwitcherProps) {
  const liveSelected = activeView === 'trie'

  return (
    <div className="border-b border-slate-200 bg-gradient-to-b from-slate-50/95 to-white px-2.5 py-2 sm:px-3 sm:py-2.5">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-tight text-slate-800 sm:text-sm">
          Real-world trie applications
        </p>
        <p className="text-[9px] text-slate-500 sm:text-[10px]">Same prefix tree · different products</p>
      </div>

      <div role="tablist" aria-label="Graph view" className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
        <button
          type="button"
          role="tab"
          aria-selected={liveSelected}
          onClick={() => onSelect('trie')}
          className={`flex shrink-0 items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-all lg:min-w-[11rem] ${
            liveSelected
              ? 'border-violet-500 bg-violet-600 text-white shadow-md ring-2 ring-violet-300/40'
              : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50'
          }`}
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              liveSelected ? 'bg-white/20' : 'bg-violet-100 text-violet-700'
            }`}
          >
            <GitBranch className="h-4 w-4" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-bold leading-tight">Live trie</span>
            <span
              className={`mt-0.5 block text-[9px] leading-snug ${
                liveSelected ? 'text-violet-100' : 'text-slate-500'
              }`}
            >
              Build words · trace paths
            </span>
          </span>
        </button>

        <div
          className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Applications"
        >
          {TRIE_APPLICATIONS.map((app) => (
            <AppTab
              key={app.id}
              app={app}
              selected={activeView === app.id}
              onSelect={() => onSelect(app.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/** @deprecated Use ApplicationViewSwitcher — kept for existing imports */
export const ApplicationFooter = ApplicationViewSwitcher
