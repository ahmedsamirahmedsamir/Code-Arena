import type { ConceptGraphData } from '@/types/concept-graph'

export const TRIE_CONCEPT: ConceptGraphData = {
  id: 'trie',
  title: 'Trie',
  alias: 'prefix tree · pronounced “try”',
  parts: [
    {
      id: 'search',
      title: 'Search',
      alias: 'look up · prefix · exact word',
      definition:
        'Walk one edge per character. **Search** for an exact word requires **isEnd** at the last step; **StartsWith** only checks the prefix path.',
    },
    {
      id: 'node',
      title: 'Node',
      alias: 'one character step',
      definition:
        'Each **Node** holds a **children map[rune]*** and an **isEnd** flag — every trie operation walks these links.',
    },
  ],
  definition:
    'Each edge is a **character**; **paths from the root spell strings**. Built for **prefix access** — pick an application below to explore.',
  simulation: {
    id: 'live',
    label: 'Live trie',
    hook: 'Build words · trace paths',
    accent: '#7c3aed',
    icon: 'tree',
  },
  examples: {
    id: 'examples',
    label: 'Examples',
    hook: '12 trie problems · Go code',
    accent: '#0ea5e9',
    icon: 'code',
  },
  applications: [
    {
      id: 'autocomplete',
      label: 'Autocomplete',
      hook: 'Suggest as they type',
      accent: '#f59e0b',
      icon: 'sparkles',
      view: 'autocomplete',
    },
    {
      id: 'spell-check',
      label: 'Spell check',
      hook: 'Exact word in dictionary?',
      accent: '#10b981',
      icon: 'book',
      view: 'spell-check',
    },
    {
      id: 'ip-routing',
      label: 'IP routing',
      hook: 'Longest prefix wins',
      accent: '#6366f1',
      icon: 'layers',
      view: 'ip-routing',
    },
    {
      id: 'contact-search',
      label: 'Contact search',
      hook: 'Filter by name prefix',
      accent: '#ec4899',
      icon: 'search',
      view: 'contact-search',
    },
  ],
}
