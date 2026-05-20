package trie

// Node represents one character in the trie.
type Node struct {
	children map[rune]*Node
	isEnd    bool
}

// Trie supports insert, search, and prefix lookup.
type Trie struct {
	root *Node
}

// New creates an empty trie.
func New() *Trie {
	return &Trie{
		root: &Node{children: make(map[rune]*Node)},
	}
}

// Insert adds a word to the trie.
func (t *Trie) Insert(word string) {
	panic("not implemented")
}

// Search returns true if the exact word exists.
func (t *Trie) Search(word string) bool {
	panic("not implemented")
}

// StartsWith returns true if any word in the trie has this prefix.
func (t *Trie) StartsWith(prefix string) bool {
	panic("not implemented")
}
