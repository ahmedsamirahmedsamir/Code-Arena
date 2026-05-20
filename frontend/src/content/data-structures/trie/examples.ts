import { compactCode } from '@/lib/compact-code'

export type TrieExampleId =
  | 'basic-word-storage'
  | 'frequency-tracking'
  | 'case-insensitive-search'
  | 'recursive-deletion'
  | 'lexicographical-sorting'
  | 'clear-branch'
  | 'autocomplete'
  | 'spell-suggest'
  | 'longest-prefix'
  | 'ip-routing'
  | 'wildcard-search'
  | 'suffix-indexing'

export interface TrieExample {
  id: TrieExampleId
  /** Short label for the vertical tab — wrap key terms in **double asterisks** */
  label: string
  /** Title with **emphasis** on operative terms */
  title: string
  problemSet: string
  /** Problem statement with **emphasis** on key concepts */
  statement: string
  code: string
}

export const TRIE_EXAMPLES: TrieExample[] = [
  {
    id: 'basic-word-storage',
    label: '**Word** storage',
    title: 'Basic **Word Storage**',
    problemSet: 'Fundamental String Operations',
    statement:
      'Store a **dictionary** without **hash collisions**. The trie uses **implicit keys** — each path from the root spells a word. Load a slice of words and guarantee that lookup time stays strictly bound by **word length**, even with millions of keys.',
    code: compactCode(`type Dictionary struct {
    root *TrieNode
}

func (d *Dictionary) Load(words []string) {
    for _, w := range words {
        d.root.Insert(w)
    }
}`),
  },
  {
    id: 'frequency-tracking',
    label: '**Frequency**',
    title: '**Frequency** Tracking',
    problemSet: 'Fundamental String Operations',
    statement:
      'Transform the trie into a **frequency map** by replacing the boolean sentinel with an **integer counter**. Each insertion increments the count at the terminal node, enabling **O(m)** frequency lookups where m is word length.',
    code: compactCode(`type FreqNode struct {
    children map[rune]*FreqNode
    count    int
}

func (n *FreqNode) Increment(word string) {
    curr := n
    for _, r := range word {
        if curr.children[r] == nil {
            curr.children[r] = &FreqNode{children: make(map[rune]*FreqNode)}
        }
        curr = curr.children[r]
    }
    curr.count++
}`),
  },
  {
    id: 'case-insensitive-search',
    label: '**Ignore** case',
    title: 'Case-**Insensitive** Search',
    problemSet: 'Fundamental String Operations',
    statement:
      '**Normalization** must occur before insertion or search to maintain **edge consistency**. Lowercase all input at the boundary so the trie stores a single **canonical form** and SearchInsensitive delegates to the standard search.',
    code: compactCode(`import "strings"

func (n *TrieNode) SearchInsensitive(word string) bool {
    return n.Search(strings.ToLower(word))
}`),
  },
  {
    id: 'recursive-deletion',
    label: '**Deletion**',
    title: 'Recursive **Deletion** (Set-to-Null & Prune)',
    problemSet: 'Advanced Manipulation and Pruning',
    statement:
      'Remove a word while maintaining the **"all leaves are terminal"** invariant. Recursively clear **isEnd** and delete child nodes that have no children and are not marked as word endings, **reclaiming memory** along the pruned path.',
    code: compactCode(`func (n *TrieNode) Delete(word string) bool {
    return n.deleteRecursive(word, 0)
}

func (n *TrieNode) deleteRecursive(word string, index int) bool {
    if index == len(word) {
        if !n.isEnd { return false }
        n.isEnd = false
        return len(n.children) == 0
    }
    char := rune(word[index])
    child, exists := n.children[char]
    if !exists { return false }
    shouldDeleteChild := child.deleteRecursive(word, index+1)
    if shouldDeleteChild {
        delete(n.children, char)
        return len(n.children) == 0 && !n.isEnd
    }
    return false
}`),
  },
  {
    id: 'lexicographical-sorting',
    label: '**Lex** sort',
    title: '**Lexicographical** Sorting',
    problemSet: 'Advanced Manipulation and Pruning',
    statement:
      'Collect all words stored under a prefix in **alphabetical order**. A **pre-order traversal** with sorted child keys yields strings in lexicographical order — essential for **autocomplete ranking** and dictionary exports.',
    code: compactCode(`import "sort"

func (n *TrieNode) GetWords(prefix string, result *[]string) {
    if n.isEnd { *result = append(*result, prefix) }
    keys := make([]rune, 0, len(n.children))
    for k := range n.children { keys = append(keys, k) }
    sort.Slice(keys, func(i, j int) bool { return keys[i] < keys[j] })
    for _, k := range keys {
        n.children[k].GetWords(prefix+string(k), result)
    }
}`),
  },
  {
    id: 'clear-branch',
    label: '**Clear** branch',
    title: 'Memory-Efficient **Node Clearing**',
    problemSet: 'Advanced Manipulation and Pruning',
    statement:
      'In Go, **disconnecting the root reference** to a branch allows the **garbage collector** to reclaim the entire sub-trie. Navigate to the parent of the target prefix and delete the child pointer — no manual node-by-node cleanup required.',
    code: compactCode(`func (t *Trie) ClearBranch(prefix string) bool {
    if prefix == "" { return false }
    parent := t.root
    for _, r := range prefix[:len(prefix)-1] {
        child, ok := parent.children[r]
        if !ok { return false }
        parent = child
    }
    last := rune(prefix[len(prefix)-1])
    if parent.children[last] == nil { return false }
    delete(parent.children, last)
    return true
}`),
  },
  {
    id: 'autocomplete',
    label: '**Autocomplete**',
    title: '**Autocomplete** System',
    problemSet: 'Search Engine & Dictionary Logic',
    statement:
      'Navigate to the **prefix node**, then perform a **depth-first search** to collect all reachable terminal nodes. This powers type-ahead suggestions in search bars, IDE completions, and contact pickers with **O(m + k)** cost where k is the number of matches.',
    code: compactCode(`func (n *TrieNode) Autocomplete(prefix string) []string {
    curr := n
    for _, r := range prefix {
        if curr = curr.children[r]; curr == nil { return nil }
    }
    var suggestions []string
    curr.GetWords(prefix, &suggestions)
    return suggestions
}`),
  },
  {
    id: 'spell-suggest',
    label: '**Spell** suggest',
    title: 'Spell Checker with **Suggestions**',
    problemSet: 'Search Engine & Dictionary Logic',
    statement:
      'When an exact search fails, return the **closest valid prefix** as a suggestion. Walk as far as possible along the input; the **longest matched prefix** becomes the correction hint — the same trick browsers use for **"Did you mean…?"**',
    code: compactCode(`import "strings"

func (n *TrieNode) Suggest(word string) string {
    curr := n
    var lastValid strings.Builder
    for _, r := range word {
        if next, exists := curr.children[r]; exists {
            curr = next
            lastValid.WriteRune(r)
        } else { break }
    }
    return lastValid.String()
}`),
  },
  {
    id: 'longest-prefix',
    label: '**Longest** match',
    title: 'Longest **Prefix Match**',
    problemSet: 'Search Engine & Dictionary Logic',
    statement:
      'Track the **deepest terminal node** while traversing the input. Essential for **Internet routing** and URL matching — when multiple prefixes match, the **longest one wins**.',
    code: compactCode(`import "strings"

func (n *TrieNode) LongestPrefix(word string) string {
    curr := n
    longest := ""
    var builder strings.Builder
    for _, r := range word {
        if next, exists := curr.children[r]; exists {
            curr = next
            builder.WriteRune(r)
            if curr.isEnd { longest = builder.String() }
        } else { break }
    }
    return longest
}`),
  },
  {
    id: 'ip-routing',
    label: '**IP** routing',
    title: 'IP Routing Table (**Bitwise Trie**)',
    problemSet: 'Network and System Optimization',
    statement:
      'Treat the **32 bits** of an IPv4 address as keys. **Bitwise tries** use fixed **[2]*BitNode** children for **O(1) edge following** per bit — the standard structure behind **longest-prefix routing** in hardware and software routers.',
    code: compactCode(`type BitNode struct {
    children [2]*BitNode
    gateway  string
}

func (n *BitNode) InsertIP(ip uint32, gateway string) {
    curr := n
    for i := 31; i >= 0; i-- {
        bit := (ip >> i) & 1
        if curr.children[bit] == nil { curr.children[bit] = &BitNode{} }
        curr = curr.children[bit]
    }
    curr.gateway = gateway
}`),
  },
  {
    id: 'wildcard-search',
    label: '**Wildcard**',
    title: '**Wildcard** Search',
    problemSet: 'Network and System Optimization',
    statement:
      'Match patterns where **"."** acts as a wildcard for any single character. **Recursion** explores all child paths when a wildcard is encountered — the same **pattern-matching** primitive used in DNS and glob engines.',
    code: compactCode(`func (n *TrieNode) SearchWildcard(pattern string) bool {
    if len(pattern) == 0 { return n.isEnd }
    char := rune(pattern[0])
    if char != '.' {
        if child, exists := n.children[char]; exists {
            return child.SearchWildcard(pattern[1:])
        }
        return false
    }
    for _, child := range n.children {
        if child.SearchWildcard(pattern[1:]) { return true }
    }
    return false
}`),
  },
  {
    id: 'suffix-indexing',
    label: '**Suffix** index',
    title: 'Substring Indexing (**Suffix Trees**)',
    problemSet: 'Network and System Optimization',
    statement:
      'Perform **full-text search** by inserting all **suffixes** of a string. Each suffix becomes a path in the trie, enabling **O(m) substring lookup**. For production systems, **edge compression** keeps memory closer to O(n) instead of O(n²).',
    code: compactCode(`func BuildSuffixTrie(text string) *TrieNode {
    root := NewTrieNode()
    for i := 0; i < len(text); i++ {
        root.Insert(text[i:])
    }
    return root
}`),
  },
]

export const DEFAULT_TRIE_EXAMPLE_ID: TrieExampleId = TRIE_EXAMPLES[0].id

export const VALID_TRIE_EXAMPLE_IDS = new Set<TrieExampleId>(TRIE_EXAMPLES.map((e) => e.id))
