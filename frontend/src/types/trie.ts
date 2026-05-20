/** Trie visualizer and application panel types (shared across UI layers). */

export type TrieApplicationId = 'autocomplete' | 'spell-check' | 'ip-routing' | 'contact-search'

export type TrieVisualizerView = 'trie' | TrieApplicationId

/** Active graph panel on the trie landing page. */
export type GraphMainView = TrieVisualizerView | 'examples'
