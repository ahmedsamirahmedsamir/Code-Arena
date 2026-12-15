import { createContext, useContext } from 'react'
import type { GraphMainView } from '@/types/trie'
import type { TrieCodeTabId, TrieExampleId } from '@/content/data-structures'
import type { TrieSessionSnapshot } from '@/lib/trie-session-storage'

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

export const TrieSessionContext = createContext<TrieSessionContextValue | null>(null)

export function useTrieSession(): TrieSessionContextValue {
  const ctx = useContext(TrieSessionContext)
  if (!ctx) {
    throw new Error('useTrieSession must be used within TrieSessionProvider')
  }
  return ctx
}
