package linkedlist

// Node is a singly linked list node.
type Node struct {
	Val  int
	Next *Node
}

// New creates a linked list from a slice (useful for tests).
func New(vals ...int) *Node {
	if len(vals) == 0 {
		return nil
	}
	head := &Node{Val: vals[0]}
	curr := head
	for _, v := range vals[1:] {
		curr.Next = &Node{Val: v}
		curr = curr.Next
	}
	return head
}

// ToSlice converts a linked list back to a slice (useful for tests).
func ToSlice(head *Node) []int {
	var out []int
	for head != nil {
		out = append(out, head.Val)
		head = head.Next
	}
	return out
}
