import { Link } from 'react-router-dom'
import { ArrowRight, GitBranch } from 'lucide-react'
import { meta, phases, visiblePhaseNumbers } from '@/content/curriculum'
import { GraphText } from '@/components/GraphText'
import { SketchBox, SketchButton, SketchHighlight } from '@/components/sketch'
import { routes } from '@/lib/navigation'

export function HomePage() {
  const visiblePhases = phases.filter((p) => visiblePhaseNumbers.includes(p.number))

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-12 sm:px-6 sm:py-16">
      <header className="text-center">
        <SketchBox fill="#fde047" stroke="#1e293b" seed={1} padding="0.75rem 1.25rem" className="mx-auto w-fit">
          <p className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wide text-slate-700">
            Code Arena
          </p>
        </SketchBox>
        <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold text-slate-900 sm:text-5xl">
          <SketchHighlight type="underline" color="#a5f3fc" padding={6}>
            Learn trees by building
          </SketchHighlight>
        </h1>
        <div className="mx-auto mt-4 max-w-lg text-lg text-slate-600">
          <GraphText graph={meta.subtitle} />
        </div>
      </header>

      <section aria-label="Explore" className="mt-12 space-y-4">
        <h2 className="font-hand text-sm font-bold uppercase tracking-wide text-slate-500">Start here</h2>

        <Link
          to={routes.trie}
          className="group block rounded-xl border-2 border-dashed border-slate-300/80 bg-white/80 p-5 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50/40 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900 group-hover:text-violet-900">
                Trie
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Interactive trie explorer — visualize operations, study examples, and walk through
                real-world applications.
              </p>
            </div>
            <SketchBox fill="#ddd6fe" stroke="#5b21b6" seed={17} padding="0.5rem" roughness={1.5}>
              <GitBranch className="h-5 w-5 text-violet-800" aria-hidden />
            </SketchBox>
          </div>
          <div className="mt-4">
            <SketchButton variant="secondary" elevation={2}>
              Open trie page
              <ArrowRight className="h-4 w-4" aria-hidden />
            </SketchButton>
          </div>
        </Link>
      </section>

      {visiblePhases.length > 0 && (
        <section aria-label="Curriculum" className="mt-12 space-y-4">
          <h2 className="font-hand text-sm font-bold uppercase tracking-wide text-slate-500">Curriculum</h2>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white/80">
            {visiblePhases.map((phase) => (
              <li key={phase.id}>
                <Link
                  to={routes.phase(phase.slug)}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-slate-50"
                >
                  <span className="font-medium text-slate-800">
                    Phase {phase.number}: {phase.title}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
