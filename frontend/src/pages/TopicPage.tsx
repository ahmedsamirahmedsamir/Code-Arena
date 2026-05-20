import { Link, useParams } from 'react-router-dom'
import { getTopic } from '@/content/curriculum'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { StatusBadge } from '@/components/StatusBadge'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { routes } from '@/lib/navigation'
import { GraphText } from '@/components/GraphText'

export function TopicPage() {
  const { phaseSlug = '', topicSlug = '' } = useParams()
  const ctx = getTopic(phaseSlug, topicSlug)

  if (!ctx) return <NotFoundPage />

  const { phase, topic } = ctx
  const done = topic.problems.filter((p) => p.status === 'completed').length

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { label: 'Home', to: routes.home },
          { label: phase.title, to: routes.phase(phase.slug) },
          { label: topic.title },
        ]}
      />

      <header className="mt-6 border-b border-slate-200 pb-6">
        <p className="text-sm text-slate-500">
          Phase {phase.number} · Topic {topic.order}
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-slate-900">
          {topic.title}
        </h1>
        <div className="mt-2 max-w-2xl">
          <GraphText graph={topic.summary} />
        </div>
        {topic.datastructurePath && (
          <p className="mt-2 font-mono text-xs text-slate-400">{topic.datastructurePath}</p>
        )}
        <p className="mt-3 text-sm text-slate-500">
          {done} of {topic.problems.length} completed
        </p>
      </header>

      <ul className="mt-6 divide-y divide-slate-100 border-t border-slate-100">
        {topic.problems.map((problem) => (
          <li key={problem.id}>
            <Link
              to={routes.problem(phase.slug, topic.slug, problem.slug)}
              className="flex items-center justify-between gap-2 py-3 text-sm hover:bg-slate-50"
            >
              <span className="text-slate-800">{problem.title}</span>
              <StatusBadge status={problem.status} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
