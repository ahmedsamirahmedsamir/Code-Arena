export class TrieNode {
  char: string
  children: Map<string, TrieNode>
  isEndOfWord: boolean
  /** Insertion count at terminal nodes (frequency trie) */
  count: number
  id: string

  constructor(char = '', id = 'root') {
    this.char = char
    this.children = new Map()
    this.isEndOfWord = false
    this.count = 0
    this.id = id
  }
}

export interface D3HierarchyNode {
  name: string
  id: string
  isEndOfWord: boolean
  /** Shown on diagram when > 0 */
  terminalCount?: number
  children?: D3HierarchyNode[]
}

export class Trie {
  root: TrieNode
  private nodeCounter = 0

  constructor() {
    this.root = new TrieNode('', 'root')
  }

  insert(word: string): void {
    let current = this.root
    let path = 'root'

    for (const char of word) {
      path += `-${char}`
      if (!current.children.has(char)) {
        this.nodeCounter++
        current.children.set(char, new TrieNode(char, path))
      }
      current = current.children.get(char)!
    }
    current.isEndOfWord = true
  }

  /** Insert `word` and add `amount` to the terminal count (frequency trie). */
  incrementWord(word: string, amount = 1): void {
    let current = this.root
    let path = 'root'

    for (const char of word) {
      path += `-${char}`
      if (!current.children.has(char)) {
        this.nodeCounter++
        current.children.set(char, new TrieNode(char, path))
      }
      current = current.children.get(char)!
    }
    current.isEndOfWord = true
    current.count += amount
  }

  search(word: string): boolean {
    let current = this.root
    for (const char of word) {
      if (!current.children.has(char)) {
        return false
      }
      current = current.children.get(char)!
    }
    return current.isEndOfWord
  }

  /** True when `prefix` exists as a path (word may or may not end there). */
  startsWith(prefix: string): boolean {
    let current = this.root
    for (const char of prefix) {
      if (!current.children.has(char)) {
        return false
      }
      current = current.children.get(char)!
    }
    return true
  }

  /** Node ids from root following `query` (stops at first missing character). */
  pathIdsFor(query: string): string[] {
    const ids = [this.root.id]
    let current = this.root
    for (const char of query) {
      const next = current.children.get(char)
      if (!next) break
      ids.push(next.id)
      current = next
    }
    return ids
  }

  countNodes(): number {
    return this._countNodes(this.root)
  }

  private _countNodes(node: TrieNode): number {
    let n = 1
    for (const child of node.children.values()) {
      n += this._countNodes(child)
    }
    return n
  }

  delete(word: string): boolean {
    return this._delete(this.root, word, 0)
  }

  private _delete(current: TrieNode, word: string, index: number): boolean {
    if (index === word.length) {
      if (!current.isEndOfWord) return false
      current.isEndOfWord = false
      return current.children.size === 0
    }

    const char = word[index]
    const node = current.children.get(char)
    if (!node) return false

    const shouldDeleteCurrentNode = this._delete(node, word, index + 1)

    if (shouldDeleteCurrentNode) {
      current.children.delete(char)
      return current.children.size === 0 && !current.isEndOfWord
    }

    return false
  }

  toD3Format(): D3HierarchyNode {
    return this._toD3Format(this.root)
  }

  private _toD3Format(node: TrieNode): D3HierarchyNode {
    const d3Node: D3HierarchyNode = {
      name: node.char === '' ? 'Root' : node.char,
      id: node.id,
      isEndOfWord: node.isEndOfWord,
      ...(node.isEndOfWord && node.count > 0 ? { terminalCount: node.count } : {}),
    }

    if (node.children.size > 0) {
      d3Node.children = Array.from(node.children.values())
        .sort((a, b) => a.char.localeCompare(b.char))
        .map((child) => this._toD3Format(child))
    }

    return d3Node
  }
}
