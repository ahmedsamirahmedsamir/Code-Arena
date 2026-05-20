# Code Arena

Go workspace for learning data structures, algorithms, and problem solving — **hardest topics first**, working backward to fundamentals.

## Approach

Topics are ordered **17 → 1** (reverse of the classic curriculum). Each phase groups related areas. Work through phases in order; within a phase, follow the topic order listed in that phase's README.

| Phase | Topics (solve in this order) |
|-------|------------------------------|
| **1** | Trie → Dynamic Programming → Greedy |
| **2** | Heap → Graph → BST → Tree |
| **3** | Backtracking → Recursion |
| **4** | Linked List → Queue → Stack |
| **5** | Hashing → Sorting → Searching |
| **6** | String → Arrays & Matrix |

### Full topic map (classic order → your order)

| # | Topic | Phase |
|---|-------|-------|
| 17 | Trie | 1 |
| 16 | Dynamic Programming | 1 |
| 15 | Greedy | 1 |
| 14 | Graph | 2 |
| 13 | Heap / Priority Queue | 2 |
| 12 | BST | 2 |
| 11 | Tree | 2 |
| 10 | Backtracking | 3 |
| 9 | Recursion | 3 |
| 8 | Linked List | 4 |
| 7 | Queue | 4 |
| 6 | Stack | 4 |
| 5 | Hashing | 5 |
| 4 | Sorting | 5 |
| 3 | Searching | 5 |
| 2 | String | 6 |
| 1 | Arrays & Matrix | 6 |

## Structure

```
.
├── datastructures/          # Build core DS from scratch as you reach each topic
├── problems/
│   ├── _template/             # Copy when adding a new problem
│   ├── phase-01-trie-dp-greedy/
│   ├── phase-02-heap-graph-trees/
│   ├── phase-03-backtracking-recursion/
│   ├── phase-04-linkedlist-queue-stack/
│   ├── phase-05-hashing-sorting-searching/
│   └── phase-06-strings-arrays-matrix/
├── Makefile
└── go.mod
```

## Commands

```bash
# All tests
make test

# One problem
make test-problem PROBLEM=problems/phase-06-strings-arrays-matrix/01-arrays-matrix/two-sum

# Entire phase
make test-phase PHASE=phase-01-trie-dp-greedy

# Entire topic
make test-topic TOPIC=problems/phase-01-trie-dp-greedy/17-trie

make fmt
make vet
```

## Adding a problem

1. Copy `problems/_template/` into the topic folder, e.g.  
   `problems/phase-01-trie-dp-greedy/17-trie/implement-trie/`
2. Rename the package in `solution.go` and `solution_test.go`
3. Implement and test
4. Run `make test-problem PROBLEM=problems/phase-01-trie-dp-greedy/17-trie/implement-trie`

Each problem gets its own subfolder with `solution.go` + `solution_test.go`.

## Current focus

**Phase 1 → Topic 17: Trie** — start in `problems/phase-01-trie-dp-greedy/17-trie/` and `datastructures/trie/`.

See [problems/phase-01-trie-dp-greedy/README.md](problems/phase-01-trie-dp-greedy/README.md) for suggested problems.
