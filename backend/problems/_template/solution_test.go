//go:build ignore

package template

import "testing"

func TestSolve(t *testing.T) {
	tests := []struct {
		name string
		// add inputs
		want /* return type */
	}{
		// {name: "example", want: ...},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Solve(/* args */)
			if got != tt.want {
				t.Errorf("Solve() = %v, want %v", got, tt.want)
			}
		})
	}
}
