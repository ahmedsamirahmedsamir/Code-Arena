import { CodeBlock } from '@/components/CodeBlock'
import { HighlightedText } from '@/components/HighlightedText'
import { TRIE_EXAMPLES } from '@/content/data-structures'
import { useTrieSession } from '@/contexts/TrieSessionContext'

const PROBLEM_SET_ACCENT: Record<string, { border: string; text: string; dot: string }> = {
  'Fundamental String Operations': {
    border: 'border-amber-400/60',
    text: 'text-amber-800',
    dot: 'bg-amber-500',
  },
  'Advanced Manipulation and Pruning': {
    border: 'border-violet-400/60',
    text: 'text-violet-800',
    dot: 'bg-violet-500',
  },
  'Search Engine & Dictionary Logic': {
    border: 'border-emerald-400/60',
    text: 'text-emerald-800',
    dot: 'bg-emerald-500',
  },
  'Network and System Optimization': {
    border: 'border-indigo-400/60',
    text: 'text-indigo-800',
    dot: 'bg-indigo-500',
  },
}

function groupExamplesBySet() {
  const groups: { problemSet: string; examples: typeof TRIE_EXAMPLES }[] = []
  for (const example of TRIE_EXAMPLES) {
    const last = groups[groups.length - 1]
    if (last?.problemSet === example.problemSet) {
      last.examples.push(example)
    } else {
      groups.push({ problemSet: example.problemSet, examples: [example] })
    }
  }
  return groups
}

export function TrieExamplesPanel() {
  const { activeExampleId, setActiveExampleId } = useTrieSession()
  const active =
    TRIE_EXAMPLES.find((example) => example.id === activeExampleId) ?? TRIE_EXAMPLES[0]
  const setAccent = PROBLEM_SET_ACCENT[active.problemSet] ?? PROBLEM_SET_ACCENT['Fundamental String Operations']
  const groups = groupExamplesBySet()
  let exampleIndex = 0

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-[linear-gradient(180deg,#fffef9_0%,#ffffff_38%,#f8fafc_100%)] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <nav
          aria-label="Trie examples"
          className="flex shrink-0 flex-row gap-1 overflow-x-auto border-b border-slate-200/80 bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)] p-2 lg:w-60 lg:flex-col lg:gap-0 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-0 xl:w-64"
        >
          {groups.map((group) => {
            const accent = PROBLEM_SET_ACCENT[group.problemSet] ?? PROBLEM_SET_ACCENT['Fundamental String Operations']
            return (
              <div key={group.problemSet} className="shrink-0 lg:shrink lg:border-b lg:border-slate-200/70 lg:last:border-b-0">
                <p
                  className={`hidden px-3 pb-1.5 pt-3 font-hand text-[10px] font-bold uppercase tracking-[0.14em] lg:block ${accent.text}`}
                >
                  {group.problemSet}
                </p>
                <div className="flex flex-row gap-1 lg:flex-col lg:gap-0 lg:px-1.5 lg:pb-2">
                  {group.examples.map((example) => {
                    exampleIndex += 1
                    const index = exampleIndex
                    const selected = active.id === example.id
                    return (
                      <button
                        key={example.id}
                        type="button"
                        aria-current={selected ? 'true' : undefined}
                        onClick={() => setActiveExampleId(example.id)}
                        className={`group relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2 text-left transition-all duration-200 lg:w-[calc(100%-12px)] lg:px-3 lg:py-2.5 ${
                          selected
                            ? `bg-white shadow-[0_2px_8px_rgba(15,23,42,0.08),inset_3px_0_0_currentColor] ${accent.text}`
                            : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 lg:hover:shadow-sm'
                        }`}
                      >
                        <span
                          className={`shrink-0 font-mono text-[10px] font-bold tabular-nums tracking-wider ${
                            selected ? accent.text : 'text-slate-400 group-hover:text-slate-500'
                          }`}
                        >
                          {String(index).padStart(2, '0')}
                        </span>
                        <span className="flex min-w-0 items-baseline gap-px overflow-hidden">
                          <HighlightedText
                            text={example.label}
                            variant={selected ? 'tab-active' : 'tab'}
                          />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </nav>

        <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 gap-0 lg:grid-cols-2">
          <section
            aria-labelledby="example-problem-heading"
            className="min-h-0 overflow-y-auto border-b border-slate-200/80 lg:border-b-0 lg:border-r"
          >
            <header
              className={`border-b border-dashed bg-[linear-gradient(165deg,#fffef7_0%,#fef9c3_28%,#ffffff_100%)] px-5 py-5 ${setAccent.border}`}
              style={{ borderBottomWidth: 1 }}
            >
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${setAccent.dot}`} aria-hidden />
                <p
                  className={`font-hand text-[11px] font-bold uppercase tracking-[0.16em] ${setAccent.text}`}
                >
                  {active.problemSet}
                </p>
              </div>
              <h2
                id="example-problem-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-[1.65rem] font-bold leading-[1.15] tracking-tight text-slate-900"
              >
                <HighlightedText text={active.title} variant="title" />
              </h2>
              <div className="mt-3 h-px w-12 bg-gradient-to-r from-amber-400/80 to-transparent" aria-hidden />
            </header>

            <div className="px-5 py-5">
              <p className="font-hand text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Problem
              </p>
              <p className="mt-2 text-[15px] leading-[1.72] text-slate-600">
                <HighlightedText text={active.statement} variant="body" />
              </p>
            </div>
          </section>

          <section aria-labelledby="example-code-heading" className="min-h-0 overflow-y-auto bg-slate-50/40 p-4 lg:p-5">
            <p
              id="example-code-heading"
              className="mb-3 font-hand text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400"
            >
              Go implementation
            </p>
            <CodeBlock code={active.code} language="go" title={`${active.id}.go`} />
          </section>
        </div>
      </div>
    </div>
  )
}
