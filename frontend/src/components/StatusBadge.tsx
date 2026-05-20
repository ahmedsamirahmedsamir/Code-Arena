import type { ProblemStatus } from '@/types/curriculum'

const styles: Record<ProblemStatus, { bg: string; text: string; stroke: string }> = {
  'not-started': { bg: '#f1f5f9', text: 'text-slate-600', stroke: '#94a3b8' },
  'in-progress': { bg: '#fde047', text: 'text-amber-900', stroke: '#ca8a04' },
  completed: { bg: '#86efac', text: 'text-emerald-900', stroke: '#16a34a' },
}

const labels: Record<ProblemStatus, string> = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  completed: 'Done',
}

const seeds: Record<ProblemStatus, number> = {
  'not-started': 1,
  'in-progress': 2,
  completed: 3,
}

export function StatusBadge({ status }: { status: ProblemStatus }) {
  const style = styles[status]

  return (
    <span
      className={`font-hand inline-flex border-2 border-dashed px-2 py-0.5 text-xs uppercase tracking-wide ${style.text}`}
      style={{
        backgroundColor: style.bg,
        borderColor: style.stroke,
        transform: `rotate(${seeds[status] % 2 === 0 ? -1 : 1}deg)`,
      }}
    >
      {labels[status]}
    </span>
  )
}
