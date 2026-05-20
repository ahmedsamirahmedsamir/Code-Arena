import { useParams } from 'react-router-dom'
import { getPhase } from '@/content/curriculum'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { StatusBadge } from '@/components/StatusBadge'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { Link } from 'react-router-dom'
import { routes } from '@/lib/navigation'
import { GraphText } from '@/components/GraphText'
import { TopicOrderStrip } from '@/components/TopicOrderStrip'

export function PhasePage() {
  const { phaseSlug = '' } = useParams()
  const phase = getPhase(phaseSlug)

  if (!phase) return <NotFoundPage />

  const done = phase.topics.reduce(
    (n, t) => n + t.problems.filter((p) => p.status === 'completed').length,
    0,
  )
  const total = phase.topics.reduce((n, t) => n + t.problems.length, 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[{ label: 'Home', to: routes.home }, { label: `Phase ${phase.number}: ${phase.title}` }]}
      />

      <header className="mt-6 border-b border-slate-200 pb-6">
        <p className="text-sm text-slate-500">Phase {phase.number}</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-slate-900">
          {phase.title}
        </h1>
        <div className="mt-2 max-w-xl">
          <GraphText graph={phase.tagline} />
        </div>
        <div className="mt-3">
          <TopicOrderStrip phase={phase} />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          {done} of {total} problems completed
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {phase.topics.map((topic) => (
          <section key={topic.id} id={topic.slug} className="scroll-mt-24">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
              <Link to={routes.topic(phase.slug, topic.slug)} className="hover:text-blue-800">
                {topic.title}
              </Link>
            </h2>
            <div className="mt-1 max-w-lg">
              <GraphText graph={topic.summary} className="text-sm" compact />
            </div>
            {topic.datastructurePath && (
              <p className="mt-1 font-mono text-xs text-slate-400">{topic.datastructurePath}</p>
            )}
            <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
              {topic.problems.map((problem) => (
                <li key={problem.id}>
                  <Link
                    to={routes.problem(phase.slug, topic.slug, problem.slug)}
                    className="flex items-center justify-between gap-2 py-2.5 text-sm hover:bg-slate-50"
                  >
                    <span className="text-slate-800">{problem.title}</span>
                    <StatusBadge status={problem.status} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
