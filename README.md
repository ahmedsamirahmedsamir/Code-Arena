<img align="right" src=".github/icon.svg" width="84" height="84" alt="A branching trie between two code brackets">

# Code Arena

[Discussions](https://github.com/ahmedsamirahmedsamir/Code-Arena/discussions) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

Interview prep studio — **hardest topics first**, with a React learning site and Go solutions in one repo.

## Monorepo layout

```
.
├── frontend/          # React + Vite — static curriculum, explanations, UI
├── backend/           # Go — data structures, problems, tests, optional API
├── Makefile           # shortcuts for test / dev / build
└── README.md
```

### Frontend (learning site)

Trie-first landing with interactive visualizer, plus per-problem pages with:

- **Concept**, **grown-up**, **kids**, and **scenario** explanations
- **Go** code samples (more languages later)
- Progress badges and **Your track** (in-progress / completed) — update status in `frontend/src/content/curriculum.ts`
- Problem search, prev/next navigation, copyable `make test-problem` commands

```bash
cd frontend && npm install && npm run dev
# → http://localhost:8765
```

### Backend (Go practice)

```bash
# All tests
make test

# One problem
make test-problem PROBLEM=problems/phase-06-strings-arrays-matrix/01-arrays-matrix/two-sum

# Entire phase
make test-phase PHASE=phase-01-trie-bst-tree

make fmt
make vet
```

Paths are relative to `backend/` when using the Makefile from the repo root.

### Optional API server

Serves `/api/health` and can host the built frontend for deployment:

```bash
cd frontend && npm run build
make dev-api   # from repo root — http://localhost:8080
```

## Curriculum approach

Topics are ordered **17 → 1** (reverse of the classic curriculum). See the site’s topic map or phase READMEs under `backend/problems/`.

| Phase | Topics (solve in this order) |
|-------|------------------------------|
| **1** | Trie → BST → Tree |
| **2** | Dynamic Programming → Greedy → Graph |
| **3** | Heap → Backtracking → Recursion |
| **4** | Linked List → Queue → Stack |
| **5** | Hashing → Sorting → Searching |
| **6** | String → Arrays & Matrix |

## Adding content

1. **Problem in Go** — copy `backend/problems/_template/` into the right topic folder.
2. **Site entry** — add the problem in `frontend/src/content/curriculum.ts` with explanations and `code.golang`.
3. **Mark progress** — set `status: 'in-progress' | 'completed'` on that problem.

No database or auth — everything is static TypeScript content plus Go source.

## Current focus

**Phase 1 → Trie** — `backend/datastructures/trie/` and `frontend/src/content/data-structures/trie/`.

### Adding a data structure (frontend)

Mirror the trie layout under `frontend/src/content/data-structures/<id>/`:

- `concept.ts` — definition graph (`ConceptGraphData`)
- `applications.ts` — interactive demos (optional)
- `go-snippets.ts` — code tabs (optional)
- Register in `frontend/src/content/data-structures/index.ts`

Visualizer logic lives in `frontend/src/lib/<id>/`; route-scoped session contexts go in `frontend/src/contexts/`.
