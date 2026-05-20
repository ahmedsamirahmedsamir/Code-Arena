/** Essential trie.go slices — mirrors backend/datastructures/trie/trie.go */
import { compactCode } from '@/lib/compact-code'

export const TRIE_DEFINITION_CODE = compactCode(`package trie

// Node represents one character in the trie.
type Node struct {
	children map[rune]*Node
	isEnd    bool
}

// Trie supports insert, search, and prefix lookup.
type Trie struct {
	root *Node
}

// New creates an empty trie.
func New() *Trie {
	return &Trie{
		root: &Node{children: make(map[rune]*Node)},
	}
}`)

export const TRIE_INSERT_CODE = compactCode(`// Insert adds a word to the trie.
func (t *Trie) Insert(word string) {
	node := t.root
	for _, ch := range word {
		if node.children[ch] == nil {
			node.children[ch] = &Node{children: make(map[rune]*Node)}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}`)

export const TRIE_SEARCH_CODE = compactCode(`// Search returns true if the exact word exists.
func (t *Trie) Search(word string) bool {
	node := t.root
	for _, ch := range word {
		child, ok := node.children[ch]
		if !ok {
			return false
		}
		node = child
	}
	return node.isEnd
}`)

export const TRIE_STARTS_WITH_CODE = compactCode(`// StartsWith returns true if any word has this prefix.
func (t *Trie) StartsWith(prefix string) bool {
	node := t.root
	for _, ch := range prefix {
		child, ok := node.children[ch]
		if !ok {
			return false
		}
		node = child
	}
	return true
}`)

/** Shared across trie examples — Node struct plus Insert, Search, StartsWith */
export const TRIE_COMMON_CODE = compactCode(
  `${TRIE_DEFINITION_CODE}

${TRIE_INSERT_CODE}

${TRIE_SEARCH_CODE}

${TRIE_STARTS_WITH_CODE}`,
)

export type TrieCodeTabId = 'definition' | 'insert' | 'search' | 'startsWith'

export type TrieCodeTab = {
  id: TrieCodeTabId
  label: string
  code: string
  title: string
  /** Exact substring from code — circled as the core logic to memorize */
  memorize: string
  memorizeHint: string
}

function tab(
  entry: Omit<TrieCodeTab, 'code' | 'memorize'> & { code: string; memorize: string },
): TrieCodeTab {
  const code = compactCode(entry.code)
  const memorize = compactCode(entry.memorize)
  return { ...entry, code, memorize }
}

export const TRIE_CODE_TABS: TrieCodeTab[] = [
  tab({
    id: 'definition',
    label: 'Definition',
    code: TRIE_DEFINITION_CODE,
    title: 'Node · Trie · New',
    memorize: `children map[rune]*Node
isEnd    bool`,
    memorizeHint: 'Each node: child map + word-end flag',
  }),
  tab({
    id: 'insert',
    label: 'Insert',
    code: TRIE_INSERT_CODE,
    title: 'Insert',
    memorize: `node = node.children[ch]
node.isEnd = true`,
    memorizeHint: 'Walk each char, then mark the leaf',
  }),
  tab({
    id: 'search',
    label: 'Search',
    code: TRIE_SEARCH_CODE,
    title: 'Search',
    memorize: `return node.isEnd`,
    memorizeHint: 'After the walk — must land on a word-end node',
  }),
  tab({
    id: 'startsWith',
    label: 'StartsWith',
    code: TRIE_STARTS_WITH_CODE,
    title: 'StartsWith',
    memorize: `return true`,
    memorizeHint: 'Same walk — prefix exists if every edge is found',
  }),
]
