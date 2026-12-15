import { useState } from 'react'
import { Code2, GitBranch } from 'lucide-react'
import { CodeBlock } from '@/components/CodeBlock'
import { ExampleTrieIllustration } from '@/components/ExampleTrieIllustration'
import { HighlightedText } from '@/components/HighlightedText'
import { TRIE_EXAMPLES } from '@/content/data-structures'
import { TRIE_EXAMPLE_ILLUSTRATIONS } from '@/content/data-structures/trie/example-illustrations'
import { getExampleMemorize } from '@/content/data-structures/trie/example-memorize'
import {
  getExampleExtensionCode,
  getExampleFoundationCode,
  getExampleFullCode,
  TRIE_FOUNDATION_TITLE,
} from '@/content/data-structures/trie/example-solutions'
import { useTrieSession } from '@/contexts/useTrieSession'

type ExamplePanelTab = 'illustration' | 'code'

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
  const groups: { problemSet: string; offset: number; examples: typeof TRIE_EXAMPLES }[] = []
  for (const [offset, example] of TRIE_EXAMPLES.entries()) {
    const last = groups[groups.length - 1]
    if (last?.problemSet === example.problemSet) {
      last.examples.push(example)
    } else {
      groups.push({ problemSet: example.problemSet, offset, examples: [example] })
    }
  }
  return groups
}

export function TrieExamplesPanel() {
  const { activeExampleId, setActiveExampleId } = useTrieSession()
  const [panelTab, setPanelTab] = useState<ExamplePanelTab>('illustration')
  const active =
    TRIE_EXAMPLES.find((example) => example.id === activeExampleId) ?? TRIE_EXAMPLES[0]
  const illustration = TRIE_EXAMPLE_ILLUSTRATIONS[active.id]
  const extensionCode = getExampleExtensionCode(active.id)
  const fullCode = getExampleFullCode(active.id)
  const foundationCode = getExampleFoundationCode()
  const { memorize, memorizeHint } = getExampleMemorize(active.id)
  const setAccent = PROBLEM_SET_ACCENT[active.problemSet] ?? PROBLEM_SET_ACCENT['Fundamental String Operations']
  const activeIndex = TRIE_EXAMPLES.findIndex((example) => example.id === active.id) + 1
  const groups = groupExamplesBySet()

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-[linear-gradient(180deg,#fffef9_0%,#ffffff_38%,#f8fafc_100%)] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_8px_24px_rgba(15,23,42,0.06)]">
      <header
        aria-labelledby="examples-section-heading"
        className={`shrink-0 border-b border-dashed px-4 py-3 sm:px-5 ${setAccent.border}`}
        style={{ borderBottomWidth: 1 }}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white font-mono text-sm font-bold tabular-nums shadow-sm ${setAccent.text}`}
            aria-hidden
          >
            {String(activeIndex).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p className={`font-hand text-[10px] font-bold uppercase tracking-[0.14em] ${setAccent.text}`}>
              {active.problemSet}
            </p>
            <h2
              id="examples-section-heading"
              className="truncate font-[family-name:var(--font-display)] text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl"
            >
              <HighlightedText text={active.title} variant="title" />
            </h2>
          </div>
        </div>
      </header>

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
                  {group.examples.map((example, position) => {
                    const index = group.offset + position + 1
                    const selected = active.id === example.id
                    return (
                      <button
                        key={example.id}
                        type="button"
                        aria-current={selected ? 'true' : undefined}
                        onClick={() => {
                          if (!selected) setPanelTab('illustration')
                          setActiveExampleId(example.id)
                        }}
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
          <section aria-labelledby="example-problem-heading" className="min-h-0 overflow-y-auto border-b border-slate-200/80 lg:border-b-0 lg:border-r">
            <h3 id="example-problem-heading" className="sr-only">
              Problem details
            </h3>

            <div className="space-y-3 px-4 py-3">
              <p className="text-[13px] leading-snug text-slate-600">
                <HighlightedText text={active.statement} variant="body" />
              </p>

              <ul className="space-y-0.5 text-[12px] leading-snug text-slate-500">
                {active.constraints.map((item) => (
                  <li key={item} className="flex gap-1.5">
                    <span className="text-slate-300" aria-hidden>
                      ·
                    </span>
                    <HighlightedText text={item} variant="body" />
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-500">
                  {active.complexity.time}
                </span>
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-500">
                  {active.complexity.space}
                </span>
              </div>

              <div className="rounded-md border border-slate-200/80 bg-slate-50/60 px-2.5 py-2 font-mono text-[11px] leading-snug">
                <span className="text-slate-600">{active.io.input}</span>
                <span className="mx-1.5 text-slate-300">→</span>
                <span className="font-medium text-emerald-700">{active.io.output}</span>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="example-solution-heading"
            className="flex min-h-0 flex-col overflow-hidden bg-slate-50/40"
          >
            <div className="shrink-0 border-b border-slate-200/80 bg-white/80 px-4 py-2 backdrop-blur-sm">
              <div
                role="tablist"
                aria-label="Example solution views"
                className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={panelTab === 'illustration'}
                  onClick={() => setPanelTab('illustration')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    panelTab === 'illustration'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden />
                  Illustration
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={panelTab === 'code'}
                  onClick={() => setPanelTab('code')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    panelTab === 'code'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden />
                  Code
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3 lg:p-4">
              <h3 id="example-solution-heading" className="sr-only">
                {panelTab === 'illustration' ? 'Trie illustration' : 'Full Go solution'}
              </h3>
              {panelTab === 'illustration' ? (
                <ExampleTrieIllustration
                  words={illustration.words}
                  query={illustration.query}
                  displayQuery={illustration.displayQuery}
                  pathStatus={illustration.pathStatus}
                  highlightWordEnds={illustration.highlightWordEnds}
                  wordCounts={illustration.wordCounts}
                  operation={illustration.operation}
                  expected={illustration.expected}
                />
              ) : (
                <CodeBlock
                    code={extensionCode}
                    copyCode={fullCode}
                    language="go"
                    title={`${active.id}.go`}
                    memorize={memorize}
                    memorizeHint={memorizeHint}
                    foundationCode={{ title: TRIE_FOUNDATION_TITLE, code: foundationCode }}
                  />
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
