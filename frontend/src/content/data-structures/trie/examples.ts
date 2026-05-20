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
  label: string
  title: string
  problemSet: string
  /** One tight paragraph — **emphasis** on key terms */
  statement: string
  /** At most 2 sharp rules */
  constraints: string[]
  complexity: { time: string; space: string }
  io: { input: string; output: string }
  code: string
}

export const TRIE_EXAMPLES: TrieExample[] = [
  {
    id: 'basic-word-storage',
    label: '**Word** storage',
    title: 'Basic **Word Storage**',
    problemSet: 'Fundamental String Operations',
    statement:
      'Wrap insert/search in a **Dictionary**. Lookup is **O(m)** — one edge per character, not O(n) like a hash scan.',
    constraints: [
      '**Search** needs path + **isEnd** at the terminal.',
      'Shared prefixes stored once.',
    ],
    complexity: { time: 'O(m)', space: 'O(chars stored)' },
    io: { input: 'Load cat, car, card', output: 'Contains("car") ✓ · Contains("cart") ✗' },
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
      'Swap **isEnd** for **count int** at terminals. Same walk as insert; increment instead of marking a bool.',
    constraints: [
      '**Insert** increments; **Count** returns 0 if absent.',
    ],
    complexity: { time: 'O(m)', space: 'O(chars stored)' },
    io: { input: 'Insert "go" ×3', output: 'Count("go") → 3' },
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
      '**ToLower** at the API boundary so `HELLO` and `hello` share one path — never fork the tree on case.',
    constraints: [
      'Normalize on every insert and search.',
    ],
    complexity: { time: 'O(m)', space: 'same as trie' },
    io: { input: 'Insert "Hello" · Search("HELLO")', output: 'true' },
    code: compactCode(`import "strings"

func (n *TrieNode) SearchInsensitive(word string) bool {
    return n.Search(strings.ToLower(word))
}`),
  },
  {
    id: 'recursive-deletion',
    label: '**Deletion**',
    title: 'Recursive **Deletion**',
    problemSet: 'Advanced Manipulation and Pruning',
    statement:
      'Clear **isEnd**, then unwind and **delete** child pointers that are empty non-terminals. Keep nodes other words still need.',
    constraints: [
      'Deleting `car` must preserve `card`.',
      'Prune only leaf nodes with no children and **isEnd == false**.',
    ],
    complexity: { time: 'O(m)', space: 'O(m) stack' },
    io: { input: '{cat, car, card} · Delete("car")', output: 'true — card stays' },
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
      'DFS with **sorted child keys** emits words in lex order — no separate `sort.Strings` over the whole dictionary.',
    constraints: [
      'Append prefix at every **isEnd**.',
      'Sort map keys before recursing.',
    ],
    complexity: { time: 'O(k log σ)', space: 'O(k) output' },
    io: { input: 'GetWords("do")', output: 'dog, dodge, door, dot' },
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
    title: '**Clear Branch**',
    problemSet: 'Advanced Manipulation and Pruning',
    statement:
      'Walk to the **parent** of the last prefix char and `delete` one child pointer — GC reclaims the whole sub-trie.',
    constraints: [
      'Empty prefix is invalid.',
      'Sibling branches must survive.',
    ],
    complexity: { time: 'O(m)', space: 'O(1)' },
    io: { input: 'ClearBranch("app")', output: 'apple/apply gone · apricot stays' },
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
    title: '**Autocomplete**',
    problemSet: 'Search Engine & Dictionary Logic',
    statement:
      'Descend to the **prefix node**, then DFS every **isEnd** below. Cost is **O(m + k)**, not dictionary size.',
    constraints: [
      'Return nil if prefix path missing.',
    ],
    complexity: { time: 'O(m + k)', space: 'O(k)' },
    io: { input: 'Autocomplete("co")', output: 'code, coder, coding, coffee, cot' },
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
    title: 'Spell **Suggest**',
    problemSet: 'Search Engine & Dictionary Logic',
    statement:
      'Walk until the first missing edge; return the **longest matched prefix** — cheap fallback before fuzzy edit distance.',
    constraints: [
      'Result may not be a full word (e.g. `hel` from `helo`).',
    ],
    complexity: { time: 'O(m)', space: 'O(m)' },
    io: { input: 'Suggest("helo")', output: '"hel"' },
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
      'While walking, update **best** at every terminal. Deepest match wins — same rule as IP routing and URL paths.',
    constraints: [
      'Stop when the next edge is missing.',
    ],
    complexity: { time: 'O(m)', space: 'O(m)' },
    io: { input: 'LongestPrefix("carpet")', output: '"car"' },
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
    title: 'IP **Routing** (LPM)',
    problemSet: 'Network and System Optimization',
    statement:
      'Store routes in a trie; walk the address and keep the **last isEnd** seen. Bit tries use `[2]*Node` — **O(32)** per lookup.',
    constraints: [
      'Longest matching prefix selects the gateway.',
    ],
    complexity: { time: 'O(32)', space: 'O(routes × len)' },
    io: { input: 'Lookup 10.0.0.42', output: '→ 10.0.0/24' },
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
      '`.` matches any char — recurse into **all children**. Literals follow one edge. Base case: empty pattern ⇒ **isEnd**.',
    constraints: [
      'Worst case explores many branches at each `.`.',
    ],
    complexity: { time: 'O(26^d) worst', space: 'O(d) stack' },
    io: { input: 'SearchWildcard("c.r")', output: 'true (car, can, cap…)' },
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
    title: '**Suffix** Index',
    problemSet: 'Network and System Optimization',
    statement:
      'Insert every **text[i:]**; substring search = **StartsWith** on that trie. Naive build is **O(n²)** — compress in production.',
    constraints: [
      'Each substring is a prefix of some inserted suffix.',
    ],
    complexity: { time: 'O(m) search', space: 'O(n²) naive' },
    io: { input: 'Build("banana") · Search("nan")', output: 'true' },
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
