import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { FlatProblem } from '@/lib/curriculum-helpers'
import { SketchBox } from '@/components/sketch'

export function ProblemNav({ prev, next }: { prev?: FlatProblem; next?: FlatProblem }) {
  if (!prev && !next) return null

  return (
    <nav className="mt-12 grid gap-3 border-t-2 border-dashed border-slate-300 pt-8 sm:grid-cols-2">
      {prev ? (
        <Link to={prev.href}>
          <SketchBox fill="#ffffff" stroke="#334155" seed={310} padding="1rem" hover>
            <span className="font-hand inline-flex items-center gap-1 text-sm font-bold text-slate-500">
              <ChevronLeft className="h-3.5 w-3.5" /> Previous
            </span>
            <p className="mt-1 font-medium text-slate-900">{prev.problem.title}</p>
          </SketchBox>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link to={next.href}>
          <SketchBox
            fill="#bfdbfe"
            stroke="#2563eb"
            seed={311}
            padding="1rem"
            hover
            className="sm:col-start-2"
          >
            <span className="font-hand inline-flex items-center justify-end gap-1 text-sm font-bold text-blue-800">
              Next <ChevronRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-1 text-right font-medium text-slate-900">{next.problem.title}</p>
          </SketchBox>
        </Link>
      ) : null}
    </nav>
  )
}
