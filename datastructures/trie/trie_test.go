package trie

import "testing"

func TestTrie(t *testing.T) {
	t.Run("insert and search", func(t *testing.T) {
		tr := New()
		tr.Insert("apple")
		if !tr.Search("apple") {
			t.Fatal("Search(apple) = false, want true")
		}
		if tr.Search("app") {
			t.Fatal("Search(app) = true, want false")
		}
		if !tr.StartsWith("app") {
			t.Fatal("StartsWith(app) = false, want true")
		}
	})

	t.Run("multiple words", func(t *testing.T) {
		tr := New()
		tr.Insert("hello")
		tr.Insert("help")
		if !tr.Search("help") {
			t.Fatal("Search(help) = false, want true")
		}
		if tr.Search("hel") {
			t.Fatal("Search(hel) = true, want false")
		}
		if !tr.StartsWith("hel") {
			t.Fatal("StartsWith(hel) = false, want true")
		}
	})
}
