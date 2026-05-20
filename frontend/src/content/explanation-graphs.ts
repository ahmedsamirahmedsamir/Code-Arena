import type { Explanations } from '@/types/curriculum'
import { cg } from '@/lib/content-graph'

export const implementTrieExplanations: Explanations = {
  concept: cg(
    [
      { id: 'root', label: 'Root', detail: 'Empty starting point — no characters yet.' },
      { id: 'path', label: 'Character path', detail: 'Each edge is one character; paths spell words.' },
      { id: 'node', label: 'Trie node', detail: 'Maps the next character to a child node.' },
      { id: 'isEnd', label: 'isEnd', detail: 'Marks that a complete word ends at this node.' },
    ],
    [
      { from: 'root', to: 'path', label: 'walk chars' },
      { from: 'path', to: 'node' },
      { from: 'node', to: 'isEnd', label: 'word done?' },
    ],
  ),
  grownup: cg(
    [
      { id: 'cabinet', label: 'Filing cabinet' },
      { id: 'drawer', label: 'Letter drawer', detail: 'One drawer per next character.' },
      { id: 'cat', label: 'Store "cat"', detail: 'Walk C → A → T.' },
      { id: 'stamp', label: 'Stamp "word ends"', detail: 'Mark the T drawer as a complete word.' },
    ],
    [
      { from: 'cabinet', to: 'drawer' },
      { from: 'drawer', to: 'cat', label: 'for each letter' },
      { from: 'cat', to: 'stamp' },
    ],
  ),
  kids: cg(
    [
      { id: 'signs', label: 'Letter signs on a tree' },
      { id: 'follow', label: 'Follow D → O → G', detail: 'One sign per letter in order.' },
      { id: 'check', label: 'Last sign says "full word"?', detail: 'If the path exists and the last sign is a word marker, you found it!' },
    ],
    [
      { from: 'signs', to: 'follow' },
      { from: 'follow', to: 'check' },
    ],
  ),
  scenario: cg(
    [
      { id: 'phone', label: 'Phone keyboard' },
      { id: 'keystroke', label: 'Each keystroke', detail: 'Walks one level deeper in the trie.' },
      { id: 'suggest', label: 'Autocomplete suggestions', detail: 'Search engines use the same prefix-tree idea.' },
    ],
    [
      { from: 'phone', to: 'keystroke' },
      { from: 'keystroke', to: 'suggest', label: 'surfaces' },
    ],
  ),
}

export const twoSumExplanations: Explanations = {
  concept: cg(
    [
      { id: 'nums', label: 'For each number' },
      { id: 'need', label: 'Need target − num', detail: 'The complement that completes the pair.' },
      { id: 'map', label: 'Hash map value → index', detail: 'O(1) lookup for complements seen earlier.' },
      { id: 'found', label: 'Return indices', detail: 'O(n) time, one pass.' },
    ],
    [
      { from: 'nums', to: 'need', label: 'compute' },
      { from: 'need', to: 'map', label: 'lookup in' },
      { from: 'map', to: 'found', label: 'hit?' },
    ],
  ),
  grownup: cg(
    [
      { id: 'market', label: 'Flea market' },
      { id: 'item', label: 'Pick an item', detail: 'Each price tag is a number.' },
      { id: 'pair', label: 'Already seen a pair?', detail: 'Did something earlier pair with this to hit your budget (target)?' },
    ],
    [
      { from: 'market', to: 'item' },
      { from: 'item', to: 'pair' },
    ],
  ),
  kids: cg(
    [
      { id: 'cards', label: 'Number cards' },
      { id: 'pick', label: 'Pick two', detail: 'They must add up to the secret number.' },
      { id: 'remember', label: 'Remember past cards', detail: 'Keep track of every card you already looked at.' },
    ],
    [
      { from: 'cards', to: 'pick' },
      { from: 'pick', to: 'remember' },
    ],
  ),
  scenario: cg(
    [
      { id: 'report', label: 'Expense report' },
      { id: 'txns', label: 'Transactions', detail: 'Each amount is a number in the list.' },
      { id: 'refund', label: 'Find pair = refund', detail: 'Two transactions that sum to the refund amount — same pattern, different costumes.' },
    ],
    [
      { from: 'report', to: 'txns' },
      { from: 'txns', to: 'refund' },
    ],
  ),
}
