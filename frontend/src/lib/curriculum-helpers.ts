import { getVisiblePhases } from '@/content/curriculum'
import type { Phase, Problem, Topic } from '@/types/curriculum'
import { routes } from '@/lib/navigation'

export interface FlatProblem {
  phase: Phase
  topic: Topic
  problem: Problem
  href: string
}

export function flattenProblems(): FlatProblem[] {
  return getVisiblePhases().flatMap((phase) =>
    phase.topics.flatMap((topic) =>
      topic.problems.map((problem) => ({
        phase,
        topic,
        problem,
        href: routes.problem(phase.slug, topic.slug, problem.slug),
      })),
    ),
  )
}

export function getAdjacentProblems(phaseSlug: string, topicSlug: string, problemSlug: string) {
  const all = flattenProblems()
  const index = all.findIndex(
    (item) =>
      item.phase.slug === phaseSlug &&
      item.topic.slug === topicSlug &&
      item.problem.slug === problemSlug,
  )
  if (index === -1) return {}
  return {
    prev: index > 0 ? all[index - 1] : undefined,
    next: index < all.length - 1 ? all[index + 1] : undefined,
  }
}
