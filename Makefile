.PHONY: test test-all test-problem test-phase test-topic fmt vet

# Run all tests
test-all:
	go test ./...

# Run tests for a specific problem folder
test-problem:
	@test -n "$(PROBLEM)" || (echo "Usage: make test-problem PROBLEM=problems/phase-01-trie-dp-greedy/17-trie/my-problem" && exit 1)
	go test -v ./$(PROBLEM)/...

# Run all tests under a phase, e.g. make test-phase PHASE=phase-01-trie-dp-greedy
test-phase:
	@test -n "$(PHASE)" || (echo "Usage: make test-phase PHASE=phase-01-trie-dp-greedy" && exit 1)
	go test -v ./problems/$(PHASE)/...

# Run all tests under a topic folder
test-topic:
	@test -n "$(TOPIC)" || (echo "Usage: make test-topic TOPIC=problems/phase-01-trie-dp-greedy/17-trie" && exit 1)
	go test -v ./$(TOPIC)/...

test: test-all

fmt:
	go fmt ./...

vet:
	go vet ./...
