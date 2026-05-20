import type { GraphMainView } from '@/types/trie'
import {
  DEFAULT_TRIE_EXAMPLE_ID,
  TRIE_APPLICATIONS,
  TRIE_CONCEPT,
  VALID_TRIE_EXAMPLE_IDS,
  type TrieCodeTabId,
  type TrieExampleId,
} from '@/content/data-structures'

export const TRIE_SESSION_STORAGE_KEY = 'code-arena:trie-session'

export const DEFAULT_TRIE_WORDS = ['cat', 'car', 'dog'] as const
export const DEFAULT_ACTIVE_APP_ID: string | null = null
export const DEFAULT_MAIN_VIEW: GraphMainView = 'trie'
export const DEFAULT_CODE_TAB: TrieCodeTabId = 'definition'

export type TrieSessionSnapshot = {
  words: string[]
  focusWord: string | null
  mainView: GraphMainView
  activeAppId: string | null
  activeExampleId: TrieExampleId
  codeTab: TrieCodeTabId
}

const VALID_MAIN_VIEWS = new Set<GraphMainView>([
  'trie',
  'examples',
  ...TRIE_APPLICATIONS.map((app) => app.id),
])

const VALID_APP_IDS = new Set(TRIE_CONCEPT.applications.map((app) => app.id))

const VALID_CODE_TABS = new Set<TrieCodeTabId>(['definition', 'insert', 'search', 'startsWith'])

export function defaultTrieSession(): TrieSessionSnapshot {
  return {
    words: [...DEFAULT_TRIE_WORDS],
    focusWord: null,
    mainView: DEFAULT_MAIN_VIEW,
    activeAppId: DEFAULT_ACTIVE_APP_ID,
    activeExampleId: DEFAULT_TRIE_EXAMPLE_ID,
    codeTab: DEFAULT_CODE_TAB,
  }
}

function isWordList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((word) => typeof word === 'string' && /^[a-z]+$/.test(word))
  )
}

function parseSnapshot(raw: unknown): TrieSessionSnapshot | null {
  if (!raw || typeof raw !== 'object') return null

  const data = raw as Partial<TrieSessionSnapshot>
  if (!isWordList(data.words)) return null
  if (data.focusWord !== null && (typeof data.focusWord !== 'string' || !/^[a-z]+$/.test(data.focusWord))) {
    return null
  }
  if (typeof data.mainView !== 'string' || !VALID_MAIN_VIEWS.has(data.mainView as GraphMainView)) {
    return null
  }
  let activeAppId: string | null = null
  if (data.activeAppId !== undefined && data.activeAppId !== null) {
    if (typeof data.activeAppId !== 'string') return null
    if (data.activeAppId === 'live') {
      activeAppId = null
    } else if (!VALID_APP_IDS.has(data.activeAppId)) {
      return null
    } else {
      activeAppId = data.activeAppId
    }
  }
  if (typeof data.codeTab !== 'string' || !VALID_CODE_TABS.has(data.codeTab as TrieCodeTabId)) {
    return null
  }
  const activeExampleId =
    typeof data.activeExampleId === 'string' &&
    VALID_TRIE_EXAMPLE_IDS.has(data.activeExampleId as TrieExampleId)
      ? (data.activeExampleId as TrieExampleId)
      : DEFAULT_TRIE_EXAMPLE_ID

  const focusWord = data.focusWord ?? null
  if (focusWord && !data.words.includes(focusWord)) {
    return { ...data, focusWord: null } as TrieSessionSnapshot
  }

  return {
    words: [...data.words].sort(),
    focusWord,
    mainView: data.mainView as GraphMainView,
    activeAppId,
    activeExampleId,
    codeTab: data.codeTab as TrieCodeTabId,
  }
}

export function loadTrieSession(): TrieSessionSnapshot {
  if (typeof window === 'undefined') return defaultTrieSession()

  try {
    const raw = window.localStorage.getItem(TRIE_SESSION_STORAGE_KEY)
    if (!raw) return defaultTrieSession()
    return parseSnapshot(JSON.parse(raw)) ?? defaultTrieSession()
  } catch {
    return defaultTrieSession()
  }
}

export function saveTrieSession(snapshot: TrieSessionSnapshot): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(TRIE_SESSION_STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // Ignore quota / private-mode errors.
  }
}

export function clearTrieSessionStorage(): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.removeItem(TRIE_SESSION_STORAGE_KEY)
  } catch {
    // Ignore storage errors.
  }
}
