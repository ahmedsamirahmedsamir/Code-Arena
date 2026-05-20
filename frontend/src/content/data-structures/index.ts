import type { ConceptGraphData } from '@/types/concept-graph'
import { TRIE_CONCEPT } from './trie/concept'

/** Registry of interactive data-structure landing content. Add bst, linked-list, etc. here. */
export const DATA_STRUCTURE_CONCEPTS: Record<string, ConceptGraphData> = {
  trie: TRIE_CONCEPT,
}

export function getDataStructureConcept(id: string): ConceptGraphData | undefined {
  return DATA_STRUCTURE_CONCEPTS[id]
}

export * from './trie'
