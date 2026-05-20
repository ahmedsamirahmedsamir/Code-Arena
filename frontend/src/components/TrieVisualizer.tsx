import { useEffect, useMemo, useState } from 'react'
import { Plus, RotateCcw, Search, Sparkles, Trash2, X, ZoomIn } from 'lucide-react'
import { ApplicationSidebar } from '@/components/applications/ApplicationSidebar'
import { TRIE_APPLICATIONS } from '@/content/data-structures'
import type { GraphMainView } from '@/types/trie'
import { useTrieSession } from '@/contexts/TrieSessionContext'
import { DEFAULT_TRIE_WORDS } from '@/lib/trie-session-storage'
import { type SearchHighlight } from '@/components/graph/D3TrieGraph'
import { TrieVisualizerPanel } from '@/components/TrieVisualizerPanel'
import { trieFromWords } from '@/lib/trie/trie-helpers'

type Flash = { kind: 'ok' | 'err'; text: string }

const QUICK_ADD = ['apple', 'card', 'dogs', 'care']

type TrieVisualizerProps = {
  mainView: GraphMainView
  onMainViewChange: (view: GraphMainView) => void
}

export function TrieVisualizer({ mainView, onMainViewChange }: TrieVisualizerProps) {
  const { words, setWords, focusWord, setFocusWord, resetNonce } = useTrieSession()
  const [inputValue, setInputValue] = useState('')
  const [flash, setFlash] = useState<Flash | null>(null)
  const [viewResetKey, setViewResetKey] = useState(0)

  useEffect(() => {
    if (resetNonce === 0) return
    setInputValue('')
    setFlash(null)
    setViewResetKey((k) => k + 1)
  }, [resetNonce])

  const activeApp =
    mainView !== 'trie' ? TRIE_APPLICATIONS.find((a) => a.id === mainView) : undefined

  const trie = useMemo(() => trieFromWords(words), [words])
  const graphData = useMemo(() => trie.toD3Format(), [trie])

  const query = inputValue.trim().toLowerCase() || focusWord || ''
  const highlightIds = useMemo(() => new Set(trie.pathIdsFor(query)), [trie, query])

  const searchMode: SearchHighlight | null = useMemo(() => {
    if (!query) return null
    if (trie.search(query)) return 'found'
    if (trie.startsWith(query)) return 'prefix'
    if (highlightIds.size > 1) return 'prefix'
    return 'missing'
  }, [trie, query, highlightIds.size])

  const notify = (kind: Flash['kind'], text: string) => {
    setFlash({ kind, text })
    window.setTimeout(() => setFlash(null), 2800)
  }

  const normalize = (raw: string) => raw.trim().toLowerCase()

  const insertWord = (raw: string) => {
    const word = normalize(raw)
    if (!word) return false
    if (!/^[a-z]+$/.test(word)) {
      notify('err', 'Only alphabetic characters are allowed.')
      return false
    }
    if (words.includes(word)) {
      notify('err', `"${word}" is already in the trie.`)
      return false
    }
    setWords((prev) => [...prev, word].sort())
    setFocusWord(word)
    notify('ok', `Inserted "${word}".`)
    return true
  }

  const removeWord = (word: string) => {
    if (!words.includes(word)) {
      notify('err', `"${word}" is not in the trie.`)
      return false
    }
    setWords((prev) => prev.filter((w) => w !== word))
    if (focusWord === word) setFocusWord(null)
    notify('ok', `Removed "${word}".`)
    return true
  }

  const handleInsert = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (insertWord(inputValue)) {
      setInputValue('')
    }
  }

  const handleSearch = () => {
    const word = normalize(inputValue)
    if (!word) return
    setFocusWord(word)
    if (trie.search(word)) {
      notify('ok', `"${word}" is a complete word.`)
    } else if (trie.startsWith(word)) {
      notify('err', `"${word}" is only a prefix — not stored as a word.`)
    } else {
      notify('err', `"${word}" not found.`)
    }
  }

  const handleDelete = () => {
    const word = normalize(inputValue)
    if (!word) return
    if (removeWord(word)) {
      setInputValue('')
    }
  }

  const resetDefaults = () => {
    setWords([...DEFAULT_TRIE_WORDS])
    setFocusWord(null)
    setInputValue('')
    setViewResetKey((k) => k + 1)
    notify('ok', 'Restored default words.')
  }

  const clearAll = () => {
    setWords([])
    setFocusWord(null)
    setInputValue('')
    setViewResetKey((k) => k + 1)
    notify('ok', 'Cleared all words.')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <div className="flex h-full min-h-0 flex-1 flex-col gap-2 lg:flex-row lg:items-stretch">
        <aside className="h-full min-h-0 w-full shrink-0 overflow-y-auto border-r border-slate-200/80 bg-white p-3 lg:w-52 xl:w-56">
          {mainView === 'trie' ? (
            <>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-slate-900">
              Controls
            </h3>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setViewResetKey((k) => k + 1)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                title="Reset zoom"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={resetDefaults}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                title="Restore defaults"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <form onSubmit={handleInsert} className="mt-3 flex flex-col gap-2">
            <div className="flex gap-1.5">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value)
                  if (e.target.value.trim()) setFocusWord(null)
                }}
                placeholder="Add or trace…"
                className="min-w-0 flex-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                onClick={handleSearch}
                aria-label="Search"
                title="Search"
                className="flex shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-2.5 py-2 text-slate-700 hover:bg-slate-50"
              >
                <Search className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="submit"
                className="flex items-center justify-center gap-1 rounded-md bg-violet-600 py-2 text-xs font-medium text-white hover:bg-violet-500"
              >
                <Plus className="h-3.5 w-3.5" /> Insert
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex items-center justify-center gap-1 rounded-md border border-red-200 bg-red-50 py-2 text-xs text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" /> Del
              </button>
            </div>
          </form>

          {flash && (
            <p
              className={`mt-4 rounded-lg px-3 py-2 text-sm ${
                flash.kind === 'ok' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
              }`}
              role="status"
            >
              {flash.text}
            </p>
          )}

          <div className="mt-5 border-t border-dashed border-slate-200 pt-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Sparkles className="h-3.5 w-3.5" /> Quick add
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {QUICK_ADD.filter((w) => !words.includes(w)).map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => insertWord(word)}
                  className="rounded-full border border-dashed border-violet-300 bg-violet-50 px-2.5 py-0.5 font-mono text-xs text-violet-800 hover:bg-violet-100"
                >
                  + {word}
                </button>
              ))}
              {QUICK_ADD.every((w) => words.includes(w)) && (
                <span className="text-xs text-slate-400">All samples added</span>
              )}
            </div>
          </div>

          <div className="mt-5 border-t border-dashed border-slate-200 pt-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Words in trie</p>
              {words.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs text-red-600 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
            {words.length === 0 ? (
              <p className="mt-2 text-sm text-slate-400">Empty — add a word or restore defaults.</p>
            ) : (
              <ul className="mt-2 flex flex-wrap gap-2">
                {words.map((word) => {
                  const active = focusWord === word || (inputValue.trim().toLowerCase() === word && !!inputValue.trim())
                  return (
                    <li key={word}>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border py-1 pl-2.5 pr-1 font-mono text-sm transition-colors ${
                          active
                            ? 'border-violet-400 bg-violet-100 text-violet-900 ring-2 ring-violet-300/50'
                            : 'border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setFocusWord((prev) => (prev === word ? null : word))
                            setInputValue('')
                          }}
                          className="hover:underline"
                        >
                          {word}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeWord(word)}
                          className="rounded-full p-0.5 text-slate-400 hover:bg-red-100 hover:text-red-700"
                          aria-label={`Remove ${word}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <ul className="mt-3 space-y-1 border-t border-dashed border-slate-200 pt-3 text-[10px] text-slate-600">
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-violet-500" />
              Word end
            </li>
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full border border-emerald-600 bg-emerald-100" />
              Found
            </li>
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full border border-amber-500 bg-amber-100" />
              Prefix
            </li>
          </ul>
            </>
          ) : activeApp ? (
            <ApplicationSidebar app={activeApp} liveWords={words} liveQuery={query || undefined} />
          ) : null}
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <TrieVisualizerPanel
            trieWords={words}
            wordsEmpty={words.length === 0}
            graphData={graphData}
            highlightIds={query ? highlightIds : undefined}
            traceQuery={query || undefined}
            searchMode={query ? searchMode : null}
            viewResetKey={viewResetKey}
            onResetView={() => setViewResetKey((k) => k + 1)}
            onLoadDefaults={resetDefaults}
            mainView={mainView}
            onMainViewChange={onMainViewChange}
          />
        </div>
      </div>
    </div>
  )
}
