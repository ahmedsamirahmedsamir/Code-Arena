import { useMemo } from 'react'
import type { TrieApplication } from '@/content/data-structures'
import {
  autocompleteDemoPrefix,
  isWordInDictionary,
  longestPrefixMatch,
  trieFromWords,
  wordsWithPrefix,
} from '@/lib/trie/trie-helpers'
import type { PathStatus } from '@/components/applications/ApplicationTrieDiagram'

export function useApplicationPanelData(
  app: TrieApplication,
  liveWords?: string[],
  liveQuery?: string,
) {
  const resolved = useMemo(() => {
    if (app.id !== 'autocomplete' || !liveWords?.length) return app

    const demoQuery = autocompleteDemoPrefix(liveWords, liveQuery)
    const suggestions = wordsWithPrefix(liveWords, demoQuery)
    return {
      ...app,
      samples: liveWords,
      demoQuery,
      demoResult: suggestions.length > 0 ? `→ ${suggestions.join(', ')}` : '→ (no matches)',
    }
  }, [app, liveWords, liveQuery])

  const suggestions = useMemo(
    () =>
      resolved.id === 'autocomplete' || resolved.id === 'contact-search'
        ? wordsWithPrefix(resolved.samples, resolved.demoQuery)
        : [],
    [resolved],
  )

  const pathStatus: PathStatus = useMemo(() => {
    if (resolved.id === 'spell-check') {
      if (isWordInDictionary(resolved.samples, resolved.demoQuery)) return 'full'
      const trie = trieFromWords(resolved.samples)
      let node = trie.root
      for (const ch of resolved.demoQuery.toLowerCase()) {
        if (!node.children.has(ch)) return 'missing'
        node = node.children.get(ch)!
      }
      return 'prefix'
    }
    if (resolved.id === 'ip-routing') {
      const match = longestPrefixMatch(resolved.samples, resolved.demoQuery)
      return match ? 'prefix' : 'missing'
    }
    const matches = wordsWithPrefix(resolved.samples, resolved.demoQuery)
    return matches.length > 0 ? 'prefix' : 'missing'
  }, [resolved])

  const flowSteps = useMemo(() => {
    switch (resolved.id) {
      case 'autocomplete':
        return [
          {
            text: liveWords?.length
              ? `User types "${resolved.demoQuery}" (live trie dictionary)`
              : `User types "${resolved.demoQuery}"`,
            active: true,
          },
          { text: 'Walk trie along each character', active: true },
          { text: `Collect words under subtree → ${suggestions.join(', ') || 'none'}`, active: true },
        ]
      case 'spell-check':
        return [
          { text: `Look up "${resolved.demoQuery}"`, active: true },
          { text: 'Follow child edges per character', active: true },
          {
            text:
              pathStatus === 'full' ? 'Word-end bit set → valid' : 'Missing edge or no word-end → invalid',
            active: true,
          },
        ]
      case 'ip-routing':
        return [
          { text: `Packet dest: ${resolved.demoQuery}`, active: true },
          { text: 'Walk trie (bits or prefix labels)', active: true },
          {
            text: `Longest registered prefix → ${longestPrefixMatch(resolved.samples, resolved.demoQuery) ?? 'none'}`,
            active: true,
          },
        ]
      case 'contact-search':
        return [
          { text: `Filter: "${resolved.demoQuery}"`, active: true },
          { text: 'Same as autocomplete on names', active: true },
          { text: `Matches: ${suggestions.join(', ')}`, active: true },
        ]
    }
  }, [resolved, pathStatus, suggestions, liveWords?.length])

  const queryDisplay =
    resolved.id === 'ip-routing' ? resolved.demoQuery : resolved.demoQuery.toLowerCase()

  return { resolved, suggestions, pathStatus, flowSteps, queryDisplay }
}
