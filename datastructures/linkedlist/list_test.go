package linkedlist

import (
	"reflect"
	"testing"
)

func TestNewAndToSlice(t *testing.T) {
	head := New(1, 2, 3)
	got := ToSlice(head)
	want := []int{1, 2, 3}
	if !reflect.DeepEqual(got, want) {
		t.Errorf("ToSlice() = %v, want %v", got, want)
	}
}
