import { useEffect } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Braces, Plus, Search, TextQuote } from 'lucide-react'
import { CodeBlock } from '@/components/CodeBlock'
import type { SearchHighlight } from '@/components/graph/D3TrieGraph'
import { TRIE_CODE_TABS, type TrieCodeTabId } from '@/content/data-structures'
import type { TrieApplicationId } from '@/types/trie'
import { useTrieSession } from '@/contexts/TrieSessionContext'

const TAB_ICONS: Record<TrieCodeTabId, LucideIcon> = {
  definition: Braces,
  insert: Plus,
  search: Search,
  startsWith: TextQuote,
}

function tabForSearchMode(mode: SearchHighlight | null): TrieCodeTabId {
  if (mode === 'found') return 'search'
  if (mode === 'prefix') return 'startsWith'
  return 'definition'
}

function tabForApplication(id: TrieApplicationId): TrieCodeTabId {
  switch (id) {
    case 'autocomplete':
    case 'contact-search':
      return 'startsWith'
    case 'spell-check':
      return 'search'
    case 'ip-routing':
      return 'definition'
    default:
      return 'definition'
  }
}

type TrieCodePanelProps = {
  searchMode?: SearchHighlight | null
  applicationId?: TrieApplicationId
  /** When nested inside IllustrationCodeSplit — no outer card chrome */
  embedded?: boolean
}

export function TrieCodePanel({
  searchMode = null,
  applicationId,
  embedded = false,
}: TrieCodePanelProps) {
  const { codeTab: tab, setCodeTab: setTab } = useTrieSession()

  useEffect(() => {
    if (applicationId) {
      setTab(tabForApplication(applicationId))
    } else if (searchMode) {
      setTab(tabForSearchMode(searchMode))
    }
  }, [searchMode, applicationId, setTab])

  const active = TRIE_CODE_TABS.find((t) => t.id === tab) ?? TRIE_CODE_TABS[0]

  return (
    <div
      className={`flex h-full max-h-full min-h-0 flex-col overflow-hidden ${
        embedded
          ? 'rounded-none border-0 bg-transparent shadow-none'
          : 'rounded-lg border border-slate-200 bg-white shadow-sm'
      }`}
    >
      <div
        className={`shrink-0 border-b px-2 py-1 ${
          embedded ? 'border-slate-200/80 bg-white/90' : 'border-slate-200 bg-slate-50/80'
        }`}
      >
        <div
          role="tablist"
          aria-label="Trie implementation"
          className="flex flex-wrap gap-1"
        >
          {TRIE_CODE_TABS.map(({ id, label }) => {
            const selected = tab === id
            const Icon = TAB_ICONS[id]
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                  selected
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-violet-50 hover:text-violet-900'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" aria-hidden />
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div role="tabpanel" className="min-h-0 flex-1 overflow-y-auto overflow-x-auto overscroll-contain p-2">
        <CodeBlock
          code={active.code}
          language="go"
          title={active.title}
          memorize={active.memorize}
          memorizeHint={active.memorizeHint}
        />
      </div>
    </div>
  )
}
