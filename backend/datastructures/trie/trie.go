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
	node := t.root
	for _, ch := range word {
		if node.children[ch] == nil {
			node.children[ch] = &Node{children: make(map[rune]*Node)}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}

// Search returns true if the exact word exists.
func (t *Trie) Search(word string) bool {
	node := t.root
	for _, ch := range word {
		child, ok := node.children[ch]
		if !ok {
			return false
		}
		node = child
	}
	return node.isEnd
}

// StartsWith returns true if any word in the trie has this prefix.
func (t *Trie) StartsWith(prefix string) bool {
	node := t.root
	for _, ch := range prefix {
		child, ok := node.children[ch]
		if !ok {
			return false
		}
		node = child
	}
	return true
}
