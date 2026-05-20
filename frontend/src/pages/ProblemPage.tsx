import { useParams } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { getProblem } from '@/content/curriculum'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ExplanationTabs } from '@/components/ExplanationTabs'
import { CodeBlock } from '@/components/CodeBlock'
import { StatusBadge } from '@/components/StatusBadge'
import { ProblemNav } from '@/components/ProblemNav'
import { TestCommand } from '@/components/TestCommand'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { routes } from '@/lib/navigation'
import { getAdjacentProblems } from '@/lib/curriculum-helpers'
import { SketchBox } from '@/components/sketch'

export function ProblemPage() {
  const { phaseSlug = '', topicSlug = '', problemSlug = '' } = useParams()
  const ctx = getProblem(phaseSlug, topicSlug, problemSlug)

  if (!ctx) return <NotFoundPage />

  const { phase, topic, problem } = ctx
  const { prev, next } = getAdjacentProblems(phaseSlug, topicSlug, problemSlug)
  const leetcodeUrl = problem.leetcodeSlug
    ? `https://leetcode.com/problems/${problem.leetcodeSlug}/`
    : undefined

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { label: 'Home', to: routes.home },
          { label: phase.title, to: routes.phase(phase.slug) },
          { label: topic.title, to: routes.topic(phase.slug, topic.slug) },
          { label: problem.title },
        ]}
      />

      <SketchBox fill="#ffffff" stroke="#334155" seed={200} padding="1.25rem 1.5rem" className="mb-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <StatusBadge status={problem.status} />
              <span className="font-hand text-sm text-slate-500">
                Phase {phase.number} · Topic {topic.order} · {topic.title}
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-slate-900">
              {problem.title}
            </h1>
          </div>
          {leetcodeUrl && (
            <a href={leetcodeUrl} target="_blank" rel="noreferrer">
              <SketchBox fill="#f1f5f9" stroke="#64748b" seed={201} padding="0.5rem 0.75rem">
                <span className="font-hand inline-flex items-center gap-1.5 text-base text-slate-700">
                  LeetCode <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </SketchBox>
            </a>
          )}
        </header>
      </SketchBox>

      <div className="grid gap-8 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <h2 className="font-hand mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
            Explanations
          </h2>
          <ExplanationTabs explanations={problem.explanations} />
        </section>

        <section className="lg:col-span-2">
          <h2 className="font-hand mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
            Go solution
          </h2>
          {problem.code.golang ? (
            <CodeBlock code={problem.code.golang} title="solution.go" />
          ) : (
            <SketchBox fill="#f8fafc" stroke="#94a3b8" seed={202} padding="1.5rem">
              <p className="text-center text-sm text-slate-500">
                Implement in{' '}
                <code className="text-xs">backend/problems/…/{problem.slug}/</code>
                then paste the solution here.
              </p>
            </SketchBox>
          )}
          {problem.backendPath && (
            <>
              <p className="mt-3 font-mono text-xs text-slate-400">{problem.backendPath}</p>
              <TestCommand backendPath={problem.backendPath} />
            </>
          )}
        </section>
      </div>

      <ProblemNav prev={prev} next={next} />
    </div>
  )
}
