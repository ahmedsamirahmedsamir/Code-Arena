import type { CurriculumMeta, Phase, Problem } from '@/types/curriculum'
import { cg, chain, node } from '@/lib/content-graph'
import { implementTrieExplanations, twoSumExplanations } from '@/content/explanation-graphs'

function problem(
  partial: Omit<Problem, 'status' | 'explanations' | 'code'> &
    Partial<Pick<Problem, 'status' | 'explanations' | 'code'>>,
): Problem {
  return {
    status: 'not-started',
    explanations: {},
    code: {},
    ...partial,
  }
}

export const meta: CurriculumMeta = {
  title: 'Trie',
  subtitle: node('Trie tree — prefix trees for strings.'),
  approach: cg([{ id: 'trie', label: 'Trie tree' }], []),
  currentFocus: {
    phaseSlug: 'phase-01-trie-bst-tree',
    topicSlug: '17-trie',
    label: 'Trie',
  },
  languages: [
    { id: 'golang', label: 'Go', active: true },
    { id: 'python', label: 'Python', active: false },
    { id: 'typescript', label: 'TypeScript', active: false },
  ],
}

/** Phases rendered in the UI. Add more numbers when each phase is styled and ready. */
export const visiblePhaseNumbers: readonly number[] = [1]

export const phases: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Trie, BST & Tree',
    slug: 'phase-01-trie-bst-tree',
    tagline: node("Prefix trees and hierarchical structures — the core tree family."),
    topicOrderLabel: chain("17 Trie", "12 BST", "11 Tree"),
    accent: 'var(--color-phase-1)',
    topics: [
      {
        id: 'trie',
        order: 17,
        title: 'Trie',
        slug: '17-trie',
        summary: node("Build the trie in `datastructures/trie/` first, then solve prefix-tree problems."),
        datastructurePath: 'backend/datastructures/trie',
        problems: [
          problem({
            id: 'implement-trie',
            slug: 'implement-trie',
            title: 'Implement Trie',
            status: 'in-progress',
            leetcodeSlug: 'implement-trie-prefix-tree',
            backendPath: 'backend/datastructures/trie',
            explanations: implementTrieExplanations,
            code: {
              golang: `func (t *Trie) Insert(word string) {
    node := t.root
    for _, ch := range word {
        if node.children[ch] == nil {
            node.children[ch] = &Node{children: make(map[rune]*Node)}
        }
        node = node.children[ch]
    }
    node.isEnd = true
}`,
            },
          }),
          problem({ id: 'add-search-words', slug: 'add-search-words', title: 'Design Add and Search Words' }),
          problem({ id: 'longest-word-dict', slug: 'longest-word-dict', title: 'Longest Word in Dictionary' }),
          problem({ id: 'word-search-ii', slug: 'word-search-ii', title: 'Word Search II' }),
        ],
      },
      {
        id: 'bst',
        order: 12,
        title: 'BST',
        slug: '12-bst',
        summary: node("Ordered binary trees — search, insert, and validate in O(h)."),
        problems: [
          problem({ id: 'validate-bst', slug: 'validate-bst', title: 'Validate BST' }),
          problem({ id: 'kth-smallest-bst', slug: 'kth-smallest-bst', title: 'Kth Smallest in BST' }),
          problem({ id: 'lca-bst', slug: 'lca-bst', title: 'Lowest Common Ancestor of BST' }),
          problem({ id: 'insert-bst', slug: 'insert-bst', title: 'Insert into BST' }),
        ],
      },
      {
        id: 'tree',
        order: 11,
        title: 'Tree',
        slug: '11-tree',
        summary: node("Traversals, depth, diameter, serialization — the bread and butter of interviews."),
        problems: [
          problem({ id: 'max-depth', slug: 'max-depth', title: 'Max Depth' }),
          problem({ id: 'level-order', slug: 'level-order', title: 'Level Order Traversal' }),
          problem({ id: 'diameter', slug: 'diameter', title: 'Diameter of Binary Tree' }),
          problem({ id: 'serialize-tree', slug: 'serialize-tree', title: 'Serialize / Deserialize' }),
          problem({ id: 'path-sum', slug: 'path-sum', title: 'Path Sum' }),
        ],
      },
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'DP, Greedy & Graph',
    slug: 'phase-02-dp-greedy-graph',
    tagline: node("Optimal substructure, local choices, and connectivity."),
    topicOrderLabel: chain("16 DP", "15 Greedy", "14 Graph"),
    accent: 'var(--color-phase-2)',
    topics: [
      {
        id: 'dp',
        order: 16,
        title: 'Dynamic Programming',
        slug: '16-dp',
        summary: node("Break problems into overlapping subproblems; cache results to avoid recomputation."),
        problems: [
          problem({ id: 'climbing-stairs', slug: 'climbing-stairs', title: 'Climbing Stairs / Min Cost' }),
          problem({ id: 'house-robber', slug: 'house-robber', title: 'House Robber I & II' }),
          problem({ id: 'coin-change', slug: 'coin-change', title: 'Coin Change' }),
          problem({ id: 'lis', slug: 'lis', title: 'Longest Increasing Subsequence' }),
          problem({ id: 'edit-distance', slug: 'edit-distance', title: 'Edit Distance' }),
        ],
      },
      {
        id: 'greedy',
        order: 15,
        title: 'Greedy',
        slug: '15-greedy',
        summary: node("Make the best local choice at each step when it leads to a global optimum."),
        problems: [
          problem({ id: 'jump-game', slug: 'jump-game', title: 'Jump Game I & II' }),
          problem({ id: 'merge-intervals', slug: 'merge-intervals', title: 'Merge Intervals' }),
          problem({ id: 'non-overlap', slug: 'non-overlap', title: 'Non-overlapping Intervals' }),
          problem({ id: 'partition-labels', slug: 'partition-labels', title: 'Partition Labels' }),
          problem({ id: 'task-scheduler', slug: 'task-scheduler', title: 'Task Scheduler' }),
        ],
      },
      {
        id: 'graph',
        order: 14,
        title: 'Graph',
        slug: '14-graph',
        summary: node("Nodes and edges — BFS, DFS, topological sort, shortest paths."),
        problems: [
          problem({ id: 'num-islands', slug: 'num-islands', title: 'Number of Islands' }),
          problem({ id: 'course-schedule', slug: 'course-schedule', title: 'Course Schedule' }),
          problem({ id: 'rotting-oranges', slug: 'rotting-oranges', title: 'Rotting Oranges' }),
          problem({ id: 'network-delay', slug: 'network-delay', title: 'Network Delay Time' }),
          problem({ id: 'word-ladder', slug: 'word-ladder', title: 'Word Ladder' }),
        ],
      },
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Heap, Backtracking & Recursion',
    slug: 'phase-03-heap-backtracking-recursion',
    tagline: node("Priority queues, systematic search, and recursive decomposition."),
    topicOrderLabel: chain("13 Heap", "10 Backtracking", "9 Recursion"),
    accent: 'var(--color-phase-3)',
    topics: [
      {
        id: 'heap',
        order: 13,
        title: 'Heap / Priority Queue',
        slug: '13-heap',
        summary: node("Always extract min or max in O(log n); ideal for top-K and scheduling."),
        problems: [
          problem({ id: 'kth-largest', slug: 'kth-largest', title: 'Kth Largest Element' }),
          problem({ id: 'top-k-frequent', slug: 'top-k-frequent', title: 'Top K Frequent Elements' }),
          problem({ id: 'merge-k-lists', slug: 'merge-k-lists', title: 'Merge K Sorted Lists' }),
          problem({ id: 'find-median', slug: 'find-median', title: 'Find Median from Data Stream' }),
        ],
      },
      {
        id: 'backtracking',
        order: 10,
        title: 'Backtracking',
        slug: '10-backtracking',
        summary: node("Try a choice, recurse, backtrack if it fails."),
        problems: [
          problem({ id: 'subsets', slug: 'subsets', title: 'Subsets' }),
          problem({ id: 'permutations', slug: 'permutations', title: 'Permutations' }),
          problem({ id: 'combination-sum', slug: 'combination-sum', title: 'Combination Sum' }),
          problem({ id: 'n-queens', slug: 'n-queens', title: 'N-Queens' }),
          problem({ id: 'word-search', slug: 'word-search', title: 'Word Search' }),
          problem({ id: 'palindrome-partition', slug: 'palindrome-partition', title: 'Palindrome Partitioning' }),
        ],
      },
      {
        id: 'recursion',
        order: 9,
        title: 'Recursion',
        slug: '9-recursion',
        summary: node("Define the answer in terms of smaller instances of the same problem."),
        problems: [
          problem({ id: 'pow-x-n', slug: 'pow-x-n', title: 'Pow(x, n)' }),
          problem({ id: 'generate-parens', slug: 'generate-parens', title: 'Generate Parentheses' }),
          problem({ id: 'letter-combos', slug: 'letter-combos', title: 'Letter Combinations of Phone Number' }),
          problem({ id: 'reverse-list-rec', slug: 'reverse-list-rec', title: 'Reverse Linked List (recursive)' }),
        ],
      },
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Linked List, Queue & Stack',
    slug: 'phase-04-linkedlist-queue-stack',
    tagline: node("Linear structures — pointer manipulation and FIFO/LIFO discipline."),
    topicOrderLabel: chain("8 Linked List", "7 Queue", "6 Stack"),
    accent: 'var(--color-phase-4)',
    topics: [
      {
        id: 'linkedlist',
        order: 8,
        title: 'Linked List',
        slug: '8-linkedlist',
        summary: node("Use `datastructures/linkedlist/` helpers. Master pointers before patterns."),
        datastructurePath: 'backend/datastructures/linkedlist',
        problems: [
          problem({ id: 'reverse-list', slug: 'reverse-list', title: 'Reverse List' }),
          problem({ id: 'merge-two-lists', slug: 'merge-two-lists', title: 'Merge Two Lists' }),
          problem({ id: 'detect-cycle', slug: 'detect-cycle', title: 'Detect Cycle' }),
          problem({ id: 'reorder-list', slug: 'reorder-list', title: 'Reorder List' }),
        ],
      },
      {
        id: 'queue',
        order: 7,
        title: 'Queue',
        slug: '7-queue',
        summary: node("First-in-first-out — BFS layers and sliding windows."),
        problems: [
          problem({ id: 'queue-stacks', slug: 'queue-stacks', title: 'Implement Queue using Stacks' }),
          problem({ id: 'sliding-window-max', slug: 'sliding-window-max', title: 'Sliding Window Maximum' }),
          problem({ id: 'circular-queue', slug: 'circular-queue', title: 'Design Circular Queue' }),
        ],
      },
      {
        id: 'stack',
        order: 6,
        title: 'Stack',
        slug: '6-stack',
        summary: node("Last-in-first-out — matching, monotonic stacks, histograms."),
        problems: [
          problem({ id: 'valid-parens', slug: 'valid-parens', title: 'Valid Parentheses' }),
          problem({ id: 'min-stack', slug: 'min-stack', title: 'Min Stack' }),
          problem({ id: 'daily-temps', slug: 'daily-temps', title: 'Daily Temperatures' }),
          problem({ id: 'largest-rectangle', slug: 'largest-rectangle', title: 'Largest Rectangle in Histogram' }),
        ],
      },
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Hashing, Sorting & Searching',
    slug: 'phase-05-hashing-sorting-searching',
    tagline: node("Fast lookup, ordering, and divide-and-conquer search."),
    topicOrderLabel: chain("5 Hashing", "4 Sorting", "3 Searching"),
    accent: 'var(--color-phase-5)',
    topics: [
      {
        id: 'hashing',
        order: 5,
        title: 'Hashing',
        slug: '5-hashing',
        summary: node("Trade space for O(1) expected lookups — maps, sets, frequency tables."),
        problems: [
          problem({ id: 'group-anagrams', slug: 'group-anagrams', title: 'Group Anagrams' }),
          problem({ id: 'longest-consecutive', slug: 'longest-consecutive', title: 'Longest Consecutive Sequence' }),
          problem({ id: 'subarray-sum-k', slug: 'subarray-sum-k', title: 'Subarray Sum Equals K' }),
          problem({ id: 'lru-cache', slug: 'lru-cache', title: 'LRU Cache' }),
        ],
      },
      {
        id: 'sorting',
        order: 4,
        title: 'Sorting',
        slug: '4-sorting',
        summary: node("Know merge/quick sort implementations and when sorting unlocks the pattern."),
        problems: [
          problem({ id: 'merge-sort', slug: 'merge-sort', title: 'Merge Sort / Quick Sort' }),
          problem({ id: 'sort-colors', slug: 'sort-colors', title: 'Sort Colors' }),
          problem({ id: 'merge-intervals-sort', slug: 'merge-intervals-sort', title: 'Merge Intervals (sorting angle)' }),
          problem({ id: 'kth-largest-sort', slug: 'kth-largest-sort', title: 'Kth Largest (sorting angle)' }),
        ],
      },
      {
        id: 'searching',
        order: 3,
        title: 'Searching',
        slug: '3-searching',
        summary: node("Binary search on sorted arrays and search spaces."),
        problems: [
          problem({ id: 'binary-search', slug: 'binary-search', title: 'Binary Search' }),
          problem({ id: 'search-rotated', slug: 'search-rotated', title: 'Search in Rotated Sorted Array' }),
          problem({ id: 'find-min-rotated', slug: 'find-min-rotated', title: 'Find Minimum in Rotated Sorted Array' }),
          problem({ id: 'search-2d-matrix', slug: 'search-2d-matrix', title: 'Search a 2D Matrix' }),
        ],
      },
    ],
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Strings & Arrays',
    slug: 'phase-06-strings-arrays-matrix',
    tagline: node("Fundamentals last — strings, arrays, and matrix tricks."),
    topicOrderLabel: chain("2 String", "1 Arrays & Matrix"),
    accent: 'var(--color-phase-6)',
    topics: [
      {
        id: 'string',
        order: 2,
        title: 'String',
        slug: '2-string',
        summary: node("Two pointers, windows, and palindrome patterns on text."),
        problems: [
          problem({ id: 'valid-anagram', slug: 'valid-anagram', title: 'Valid Anagram' }),
          problem({ id: 'longest-substring', slug: 'longest-substring', title: 'Longest Substring Without Repeating Characters' }),
          problem({ id: 'longest-palindrome', slug: 'longest-palindrome', title: 'Longest Palindromic Substring' }),
          problem({ id: 'min-window', slug: 'min-window', title: 'Minimum Window Substring' }),
        ],
      },
      {
        id: 'arrays',
        order: 1,
        title: 'Arrays & Matrix',
        slug: '1-arrays-matrix',
        summary: node("Classic warm-ups — hashing, prefix products, in-place matrix transforms."),
        problems: [
          problem({
            id: 'two-sum',
            slug: 'two-sum',
            title: 'Two Sum',
            status: 'completed',
            leetcodeSlug: 'two-sum',
            backendPath: 'backend/problems/phase-06-strings-arrays-matrix/01-arrays-matrix/two-sum',
            explanations: twoSumExplanations,
            code: {
              golang: `func TwoSum(nums []int, target int) []int {
    seen := make(map[int]int, len(nums))
    for i, n := range nums {
        if j, ok := seen[target-n]; ok {
            return []int{j, i}
        }
        seen[n] = i
    }
    return nil
}`,
            },
          }),
          problem({ id: 'product-except-self', slug: 'product-except-self', title: 'Product of Array Except Self' }),
          problem({ id: 'spiral-matrix', slug: 'spiral-matrix', title: 'Spiral Matrix' }),
          problem({ id: 'set-matrix-zeroes', slug: 'set-matrix-zeroes', title: 'Set Matrix Zeroes' }),
          problem({ id: 'rotate-image', slug: 'rotate-image', title: 'Rotate Image' }),
        ],
      },
    ],
  },
]

export function isPhaseVisible(slug: string): boolean {
  const phase = phases.find((p) => p.slug === slug)
  return phase != null && visiblePhaseNumbers.includes(phase.number)
}

export function getVisiblePhases(): Phase[] {
  return phases.filter((p) => visiblePhaseNumbers.includes(p.number))
}

export function getPhase(slug: string): Phase | undefined {
  const phase = phases.find((p) => p.slug === slug)
  if (!phase || !visiblePhaseNumbers.includes(phase.number)) return undefined
  return phase
}

export function getTopic(phaseSlug: string, topicSlug: string) {
  const phase = getPhase(phaseSlug)
  const topic = phase?.topics.find((t) => t.slug === topicSlug)
  return phase && topic ? { phase, topic } : undefined
}

export function getProblem(phaseSlug: string, topicSlug: string, problemSlug: string) {
  const ctx = getTopic(phaseSlug, topicSlug)
  const prob = ctx?.topic.problems.find((p) => p.slug === problemSlug)
  return ctx && prob ? { ...ctx, problem: prob } : undefined
}

export function curriculumStats() {
  const visible = getVisiblePhases()
  const totalProblems = visible.reduce((n, p) => n + p.topics.reduce((m, t) => m + t.problems.length, 0), 0)
  const completed = visible.reduce(
    (n, p) => n + p.topics.reduce((m, t) => m + t.problems.filter((pr) => pr.status === 'completed').length, 0),
    0,
  )
  const inProgress = visible.reduce(
    (n, p) => n + p.topics.reduce((m, t) => m + t.problems.filter((pr) => pr.status === 'in-progress').length, 0),
    0,
  )
  return { totalProblems, completed, inProgress, phases: visible.length }
}
