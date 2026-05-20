import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { GraphMainView } from '@/types/trie'
import { TRIE_CONCEPT, type TrieCodeTabId, type TrieExampleId } from '@/content/data-structures'
import {
  clearTrieSessionStorage,
  defaultTrieSession,
  loadTrieSession,
  saveTrieSession,
  type TrieSessionSnapshot,
} from '@/lib/trie-session-storage'

type TrieSessionContextValue = TrieSessionSnapshot & {
  setWords: (words: string[] | ((prev: string[]) => string[])) => void
  setFocusWord: (focusWord: string | null | ((prev: string | null) => string | null)) => void
  setMainView: (view: GraphMainView) => void
  setActiveAppId: (appId: string | null) => void
  setActiveExampleId: (exampleId: TrieExampleId) => void
  setCodeTab: (tab: TrieCodeTabId) => void
  reset: () => void
  resetNonce: number
}

const TrieSessionContext = createContext<TrieSessionContextValue | null>(null)

export function TrieSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<TrieSessionSnapshot>(() => loadTrieSession())
  const [resetNonce, setResetNonce] = useState(0)

  useEffect(() => {
    saveTrieSession(session)
  }, [session])

  const setWords = useCallback((words: string[] | ((prev: string[]) => string[])) => {
    setSession((prev) => ({
      ...prev,
      words: typeof words === 'function' ? words(prev.words) : words,
    }))
  }, [])

  const setFocusWord = useCallback((focusWord: string | null | ((prev: string | null) => string | null)) => {
    setSession((prev) => ({
      ...prev,
      focusWord: typeof focusWord === 'function' ? focusWord(prev.focusWord) : focusWord,
    }))
  }, [])

  const setMainView = useCallback((view: GraphMainView) => {
    setSession((prev) => {
      if (view === 'trie') {
        return { ...prev, mainView: view, activeAppId: null }
      }
      if (view === 'examples') {
        return { ...prev, mainView: view, activeAppId: null }
      }
      const app = TRIE_CONCEPT.applications.find((entry) => entry.view === view)
      return {
        ...prev,
        mainView: view,
        activeAppId: app?.id ?? prev.activeAppId,
      }
    })
  }, [])

  const setActiveAppId = useCallback((appId: string | null) => {
    setSession((prev) => {
      if (appId === null) {
        return { ...prev, activeAppId: null, mainView: 'trie' }
      }
      const app = TRIE_CONCEPT.applications.find((entry) => entry.id === appId)
      if (!app) return prev
      return {
        ...prev,
        activeAppId: appId,
        mainView: app.view,
      }
    })
  }, [])

  const setCodeTab = useCallback((codeTab: TrieCodeTabId) => {
    setSession((prev) => ({ ...prev, codeTab }))
  }, [])

  const setActiveExampleId = useCallback((activeExampleId: TrieExampleId) => {
    setSession((prev) => ({ ...prev, activeExampleId }))
  }, [])

  const reset = useCallback(() => {
    clearTrieSessionStorage()
    setSession(defaultTrieSession())
    setResetNonce((n) => n + 1)
  }, [])

  const value = useMemo(
    () => ({
      ...session,
      setWords,
      setFocusWord,
      setMainView,
      setActiveAppId,
      setActiveExampleId,
      setCodeTab,
      reset,
      resetNonce,
    }),
    [session, setWords, setFocusWord, setMainView, setActiveAppId, setActiveExampleId, setCodeTab, reset, resetNonce],
  )

  return <TrieSessionContext.Provider value={value}>{children}</TrieSessionContext.Provider>
}

export function useTrieSession(): TrieSessionContextValue {
  const ctx = useContext(TrieSessionContext)
  if (!ctx) {
    throw new Error('useTrieSession must be used within TrieSessionProvider')
  }
  return ctx
}
