import type { PathStatus } from '@/components/applications/ApplicationTrieDiagram'
import type { TrieExampleId } from './examples'

export type TrieExampleIllustration = {
  words: string[]
  query: string
  queryLabel?: string
  displayQuery?: string
  pathStatus: PathStatus
  highlightWordEnds?: boolean
  /** Per-word insert counts — shows amber badges on terminal nodes */
  wordCounts?: Record<string, number>
  operation: string
  expected: string
}

export const TRIE_EXAMPLE_ILLUSTRATIONS: Record<TrieExampleId, TrieExampleIllustration> = {
  'basic-word-storage': {
    words: ['cat', 'car', 'card', 'cake'],
    query: 'car',
    pathStatus: 'full',
    operation: 'Search',
    expected: 'Contains("car") → true',
  },
  'frequency-tracking': {
    words: ['go', 'gone', 'goes', 'god'],
    wordCounts: { go: 3, gone: 1, goes: 1, god: 1 },
    query: 'go',
    pathStatus: 'full',
    highlightWordEnds: true,
    operation: 'Count',
    expected: 'Count("go") = 3 — badge on o node',
  },
  'case-insensitive-search': {
    words: ['hello', 'help', 'heap', 'height'],
    query: 'hel',
    displayQuery: 'HEL',
    pathStatus: 'prefix',
    operation: 'SearchInsensitive',
    expected: 'HEL → hel (normalized prefix)',
  },
  'recursive-deletion': {
    words: ['cat', 'car', 'card'],
    query: 'car',
    pathStatus: 'full',
    operation: 'Delete',
    expected: 'Delete("car") — card preserved',
  },
  'lexicographical-sorting': {
    words: ['dog', 'dot', 'dodge', 'door'],
    query: 'do',
    pathStatus: 'prefix',
    highlightWordEnds: true,
    operation: 'GetWords',
    expected: 'dog, dodge, door, dot',
  },
  'clear-branch': {
    words: ['app', 'apple', 'apply', 'apricot'],
    query: 'app',
    pathStatus: 'full',
    operation: 'ClearBranch',
    expected: 'app* removed · apricot stays',
  },
  autocomplete: {
    words: ['code', 'coder', 'coding', 'coffee', 'cot'],
    query: 'co',
    pathStatus: 'prefix',
    highlightWordEnds: true,
    operation: 'Autocomplete',
    expected: '5 matches under co',
  },
  'spell-suggest': {
    words: ['hello', 'help', 'heap', 'height'],
    query: 'hel',
    displayQuery: 'helo',
    pathStatus: 'prefix',
    operation: 'Suggest',
    expected: 'Suggest("helo") → "hel"',
  },
  'longest-prefix': {
    words: ['car', 'card', 'care', 'cargo'],
    query: 'carpet',
    pathStatus: 'prefix',
    highlightWordEnds: true,
    operation: 'LongestPrefix',
    expected: '"car" — deepest terminal before p',
  },
  'ip-routing': {
    words: ['10', '10.0', '10.0.0', '192.168'],
    query: '10.0.0',
    displayQuery: '10.0.0.42',
    pathStatus: 'full',
    operation: 'LPM',
    expected: '→ 10.0.0/24',
  },
  'wildcard-search': {
    words: ['cat', 'car', 'can', 'cap', 'cod'],
    query: 'car',
    displayQuery: 'c.r',
    queryLabel: 'pattern',
    pathStatus: 'full',
    operation: 'SearchWildcard',
    expected: 'c.r → true (car)',
  },
  'suffix-indexing': {
    words: ['a', 'na', 'ana', 'nana', 'anana', 'banana'],
    query: 'nan',
    pathStatus: 'prefix',
    highlightWordEnds: true,
    operation: 'Search',
    expected: '"nan" found in banana suffixes',
  },
}
