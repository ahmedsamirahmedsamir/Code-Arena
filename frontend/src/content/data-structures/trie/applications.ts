import type { TrieApplicationId } from '@/types/trie'

export type { TrieApplicationId } from '@/types/trie'

export type TrieApplication = {
  id: TrieApplicationId
  title: string
  /** One-line hook for the view switcher */
  hook: string
  summary: string
  scenario: string
  inputLabel: string
  samples: string[]
  demoQuery: string
  demoResult: string
}

export const TRIE_APPLICATIONS: TrieApplication[] = [
  {
    id: 'autocomplete',
    title: 'Autocomplete',
    hook: 'Suggest the next word as they type',
    summary: 'Suggest completions after each keystroke by walking the trie along the typed prefix.',
    scenario: 'Search box · IDE · mobile keyboard',
    inputLabel: 'User types',
    samples: ['cat', 'car', 'card', 'care', 'cargo', 'dog', 'donut'],
    demoQuery: 'ca',
    demoResult: '→ car, card, care, cargo, cat',
  },
  {
    id: 'spell-check',
    title: 'Spell check',
    hook: 'Is this exact word in the dictionary?',
    summary: 'Follow characters in the trie; a valid word requires an exact path and a word-end marker.',
    scenario: 'Document editor · search engines',
    inputLabel: 'Check word',
    samples: ['cat', 'car', 'card', 'care', 'dog', 'hello', 'help', 'heap'],
    demoQuery: 'cart',
    demoResult: 'Not in dictionary (path dies at t)',
  },
  {
    id: 'ip-routing',
    title: 'IP routing (LPM)',
    hook: 'Longest matching network prefix wins',
    summary: 'Longest-prefix match: route tables are often stored in a trie (or radix tree) over address bits.',
    scenario: 'Routers · firewalls · CDNs',
    inputLabel: 'Lookup IP',
    samples: ['10', '10.0', '192.168', '192.168.1'],
    demoQuery: '192.168.1.42',
    demoResult: '→ 192.168.1 (Office LAN)',
  },
  {
    id: 'contact-search',
    title: 'Contact search',
    hook: 'Filter contacts by name prefix',
    summary: 'Prefix search over names — same trie idea as autocomplete, often case-folded per character.',
    scenario: 'Phone contacts · CRM · email To: field',
    inputLabel: 'Filter by',
    samples: ['jane', 'jack', 'john', 'jill', 'james', 'alice', 'amy'],
    demoQuery: 'ja',
    demoResult: '→ james, jane, jack',
  },
]
