import { compactCode } from '@/lib/compact-code'
import type { TrieExampleId } from './examples'

export type ExampleMemorize = {
  memorize: string
  memorizeHint: string
}

function mem(memorize: string, memorizeHint: string): ExampleMemorize {
  return { memorize: compactCode(memorize), memorizeHint }
}

export const EXAMPLE_MEMORIZE: Record<TrieExampleId, ExampleMemorize> = {
  'basic-word-storage': mem(
    `for _, w := range words {
    t.Insert(w)
}`,
    'Load = Insert each word',
  ),
  'frequency-tracking': mem(
    `curr.count++`,
    'Terminal holds count, not isEnd',
  ),
  'case-insensitive-search': mem(
    `return t.Search(strings.ToLower(word))`,
    'ToLower at API boundary',
  ),
  'recursive-deletion': mem(
    `n.isEnd = false
if child.delete(word, index+1) {
    delete(n.children, char)
}`,
    'Unset isEnd · prune empty leaves on unwind',
  ),
  'lexicographical-sorting': mem(
    `sort.Slice(keys, ...)
for _, k := range keys {
    n.children[k].collectWords(...)
}`,
    'Sort child keys · DFS · emit at isEnd',
  ),
  'clear-branch': mem(
    `delete(parent.children, last)`,
    'One pointer drop removes sub-trie',
  ),
  autocomplete: mem(
    `node.collectWords(prefix, &out)`,
    'Prefix walk · then DFS terminals',
  ),
  'spell-suggest': mem(
    `if !ok { break }
return b.String()`,
    'Stop at mismatch · return prefix so far',
  ),
  'longest-prefix': mem(
    `if node.isEnd { best = b.String() }`,
    'Update best at every terminal',
  ),
  'ip-routing': mem(
    `if node.isEnd { best = matched }`,
    'LPM — last route marker wins',
  ),
  'wildcard-search': mem(
    `if ch != '.' { ... }
for _, child := range n.children { ... }`,
    'Literal → one child · `.` → all children',
  ),
  'suffix-indexing': mem(
    `t.Insert(text[i:])
return t.StartsWith(sub)`,
    'Insert suffixes · search = prefix walk',
  ),
}

export function getExampleMemorize(id: TrieExampleId): ExampleMemorize {
  return EXAMPLE_MEMORIZE[id]
}
