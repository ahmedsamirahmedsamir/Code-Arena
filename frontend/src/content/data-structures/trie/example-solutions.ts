import { compactCode } from '@/lib/compact-code'
import { TRIE_COMMON_CODE } from './go-snippets'
import type { TrieExampleId } from './examples'

function withTrieCore(extension: string): string {
  return compactCode(`${TRIE_COMMON_CODE}

${extension}`)
}

const EXAMPLE_EXTENSIONS: Record<TrieExampleId, string> = {
  'basic-word-storage': compactCode(`// Dictionary wraps the trie for bulk loading.
type Dictionary struct {
	root *Node
}

func NewDictionary() *Dictionary {
	return &Dictionary{root: New().root}
}

func (d *Dictionary) Load(words []string) {
	for _, w := range words {
		t := &Trie{root: d.root}
		t.Insert(w)
	}
}

func (d *Dictionary) Contains(word string) bool {
	return (&Trie{root: d.root}).Search(word)
}`),

  'frequency-tracking': compactCode(`package trie

type FreqNode struct {
	children map[rune]*FreqNode
	count    int
}

func NewFreqNode() *FreqNode {
	return &FreqNode{children: make(map[rune]*FreqNode)}
}

func (n *FreqNode) Insert(word string) {
	curr := n
	for _, r := range word {
		if curr.children[r] == nil {
			curr.children[r] = NewFreqNode()
		}
		curr = curr.children[r]
	}
	curr.count++
}

func (n *FreqNode) Count(word string) int {
	curr := n
	for _, r := range word {
		child, ok := curr.children[r]
		if !ok {
			return 0
		}
		curr = child
	}
	return curr.count
}`),

  'case-insensitive-search': compactCode(`import "strings"

func (t *Trie) InsertInsensitive(word string) {
	t.Insert(strings.ToLower(word))
}

func (t *Trie) SearchInsensitive(word string) bool {
	return t.Search(strings.ToLower(word))
}

func (t *Trie) StartsWithInsensitive(prefix string) bool {
	return t.StartsWith(strings.ToLower(prefix))
}`),

  'recursive-deletion': compactCode(`func (t *Trie) Delete(word string) bool {
	return t.root.delete(word, 0)
}

func (n *Node) delete(word string, index int) bool {
	if index == len(word) {
		if !n.isEnd {
			return false
		}
		n.isEnd = false
		return len(n.children) == 0
	}
	char := rune(word[index])
	child, ok := n.children[char]
	if !ok {
		return false
	}
	if child.delete(word, index+1) {
		delete(n.children, char)
		return len(n.children) == 0 && !n.isEnd
	}
	return false
}`),

  'lexicographical-sorting': compactCode(`import "sort"

func (t *Trie) WordsWithPrefix(prefix string) []string {
	node := t.root
	for _, r := range prefix {
		child, ok := node.children[r]
		if !ok {
			return nil
		}
		node = child
	}
	out := make([]string, 0)
	node.collectWords(prefix, &out)
	return out
}

func (n *Node) collectWords(prefix string, out *[]string) {
	if n.isEnd {
		*out = append(*out, prefix)
	}
	keys := make([]rune, 0, len(n.children))
	for k := range n.children {
		keys = append(keys, k)
	}
	sort.Slice(keys, func(i, j int) bool { return keys[i] < keys[j] })
	for _, k := range keys {
		n.children[k].collectWords(prefix+string(k), out)
	}
}`),

  'clear-branch': compactCode(`func (t *Trie) ClearBranch(prefix string) bool {
	if prefix == "" {
		return false
	}
	parent := t.root
	for _, r := range prefix[:len(prefix)-1] {
		child, ok := parent.children[r]
		if !ok {
			return false
		}
		parent = child
	}
	last := rune(prefix[len(prefix)-1])
	if parent.children[last] == nil {
		return false
	}
	delete(parent.children, last)
	return true
}`),

  autocomplete: compactCode(`func (t *Trie) Autocomplete(prefix string) []string {
	return t.WordsWithPrefix(prefix)
}

func (t *Trie) WordsWithPrefix(prefix string) []string {
	node := t.root
	for _, r := range prefix {
		child, ok := node.children[r]
		if !ok {
			return nil
		}
		node = child
	}
	out := make([]string, 0)
	node.collectWords(prefix, &out)
	return out
}

func (n *Node) collectWords(prefix string, out *[]string) {
	if n.isEnd {
		*out = append(*out, prefix)
	}
	for r, child := range n.children {
		child.collectWords(prefix+string(r), out)
	}
}`),

  'spell-suggest': compactCode(`import "strings"

func (t *Trie) Suggest(word string) string {
	node := t.root
	var b strings.Builder
	for _, r := range word {
		child, ok := node.children[r]
		if !ok {
			break
		}
		node = child
		b.WriteRune(r)
	}
	return b.String()
}`),

  'longest-prefix': compactCode(`import "strings"

func (t *Trie) LongestPrefix(word string) string {
	node := t.root
	best := ""
	var b strings.Builder
	for _, r := range word {
		child, ok := node.children[r]
		if !ok {
			break
		}
		node = child
		b.WriteRune(r)
		if node.isEnd {
			best = b.String()
		}
	}
	return best
}`),

  'ip-routing': compactCode(`type RouteTable struct {
	root *Node
}

func NewRouteTable() *RouteTable {
	return &RouteTable{root: &Node{children: make(map[rune]*Node)}}
}

func (rt *RouteTable) Insert(route, gateway string) {
	node := rt.root
	for _, ch := range route {
		if node.children[ch] == nil {
			node.children[ch] = &Node{children: make(map[rune]*Node)}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}

func (rt *RouteTable) LongestPrefixMatch(ip string) string {
	node := rt.root
	best := ""
	var matched string
	for _, ch := range ip {
		child, ok := node.children[ch]
		if !ok {
			break
		}
		matched += string(ch)
		node = child
		if node.isEnd {
			best = matched
		}
	}
	return best
}`),

  'wildcard-search': compactCode(`func (t *Trie) SearchWildcard(pattern string) bool {
	return t.root.searchWildcard(pattern, 0)
}

func (n *Node) searchWildcard(pattern string, i int) bool {
	if i == len(pattern) {
		return n.isEnd
	}
	ch := rune(pattern[i])
	if ch != '.' {
		child, ok := n.children[ch]
		if !ok {
			return false
		}
		return child.searchWildcard(pattern, i+1)
	}
	for _, child := range n.children {
		if child.searchWildcard(pattern, i+1) {
			return true
		}
	}
	return false
}`),

  'suffix-indexing': compactCode(`func BuildSuffixTrie(text string) *Trie {
	t := New()
	for i := 0; i < len(text); i++ {
		t.Insert(text[i:])
	}
	return t
}

func (t *Trie) ContainsSubstring(text, sub string) bool {
	return t.StartsWith(sub)
}`),
}

const USES_TRIE_FOUNDATION = new Set<TrieExampleId>([
  'basic-word-storage',
  'case-insensitive-search',
  'recursive-deletion',
  'lexicographical-sorting',
  'clear-branch',
  'autocomplete',
  'spell-suggest',
  'longest-prefix',
  'ip-routing',
  'wildcard-search',
  'suffix-indexing',
])

export const TRIE_FOUNDATION_TITLE = 'Common foundation (Node · Insert · Search · StartsWith)'

export function getExampleFoundationCode(): string {
  return TRIE_COMMON_CODE
}

export function getExampleExtensionCode(id: TrieExampleId): string {
  return EXAMPLE_EXTENSIONS[id]
}

export function getExampleFullCode(id: TrieExampleId): string {
  const extension = EXAMPLE_EXTENSIONS[id]
  if (id === 'frequency-tracking') {
    return extension
  }
  if (USES_TRIE_FOUNDATION.has(id)) {
    return withTrieCore(extension)
  }
  return extension
}

export function exampleUsesTrieFoundation(id: TrieExampleId): boolean {
  return USES_TRIE_FOUNDATION.has(id)
}
