package twosum

// TwoSum returns indices of the two numbers that add up to target.
// Uses a hash map for O(n) time and O(n) space.
func TwoSum(nums []int, target int) []int {
	seen := make(map[int]int, len(nums))
	for i, n := range nums {
		if j, ok := seen[target-n]; ok {
			return []int{j, i}
		}
		seen[n] = i
	}
	return nil
}
