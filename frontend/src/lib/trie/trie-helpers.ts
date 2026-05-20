import { Trie } from '@/lib/trie/TrieNode'

export function trieFromWords(words: string[]) {
  const trie = new Trie()
  for (const w of words) {
    trie.insert(w.toLowerCase())
  }
  return trie
}

/** Build a trie with per-word insertion counts (frequency illustration). */
export function trieFromWordCounts(wordCounts: Record<string, number>) {
  const trie = new Trie()
  for (const [word, count] of Object.entries(wordCounts)) {
    if (count > 0) {
      trie.incrementWord(word.toLowerCase(), count)
    }
  }
  return trie
}

export function wordsWithPrefix(words: string[], prefix: string): string[] {
  const p = prefix.toLowerCase()
  return words.filter((w) => w.toLowerCase().startsWith(p)).sort()
}

/** Pick a demo prefix that matches multiple live trie words when possible. */
export function autocompleteDemoPrefix(words: string[], trace?: string): string {
  const sorted = [...words].map((w) => w.toLowerCase()).sort()
  if (sorted.length === 0) return ''

  const t = trace?.trim().toLowerCase()
  if (t && sorted.some((w) => w.startsWith(t))) return t

  for (let len = 1; len <= Math.max(...sorted.map((w) => w.length)); len++) {
    const prefix = sorted[0].slice(0, len)
    if (sorted.filter((w) => w.startsWith(prefix)).length >= 2) return prefix
  }

  return sorted[0].slice(0, Math.min(2, sorted[0].length))
}

export function isWordInDictionary(words: string[], word: string): boolean {
  return trieFromWords(words).search(word.toLowerCase())
}

/** Longest route prefix that matches the query (dotted IP-style keys). */
export function longestPrefixMatch(routes: string[], query: string): string | null {
  let best: string | null = null
  for (const route of routes) {
    if (query === route || query.startsWith(`${route}.`)) {
      if (!best || route.length > best.length) best = route
    }
  }
  return best
}
