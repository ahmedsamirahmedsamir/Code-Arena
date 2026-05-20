import { useState } from 'react'
import { ChevronDown, ChevronUp, Gauge } from 'lucide-react'

const ROWS = [
  { op: 'Insert', time: 'O(m)', note: 'Up to m new nodes' },
  { op: 'Search', time: 'O(m)', note: 'Walk + word-end check' },
  { op: 'Prefix', time: 'O(m)', note: 'Same path walk' },
  { op: 'Delete', time: 'O(m)', note: 'Unmark + prune' },
  { op: 'Space', time: 'O(n·m)', note: 'Shared prefixes help' },
] as const

export function TrieComplexityOverlay() {
  const [open, setOpen] = useState(false)

  return (
    <div className="pointer-events-auto absolute bottom-2 left-2 z-10 max-w-[min(calc(100%-1rem),18rem)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 shadow-md backdrop-blur-sm hover:border-violet-300"
      >
        <span className="inline-flex items-center gap-1.5">
          <Gauge className="h-3.5 w-3.5 text-violet-600" />
          Complexity
          {!open && (
            <span className="font-mono text-[10px] font-normal text-slate-500">O(m) ops</span>
          )}
        </span>
        {open ? <ChevronDown className="h-3.5 w-3.5 shrink-0" /> : <ChevronUp className="h-3.5 w-3.5 shrink-0" />}
      </button>

      {open && (
        <div className="mt-1.5 rounded-lg border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur-sm">
          <p className="mb-2 text-[10px] leading-snug text-slate-500">
            <span className="font-mono text-slate-700">m</span> key length ·{' '}
            <span className="font-mono text-slate-700">n</span> words
          </p>
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-slate-100 text-left text-[10px] uppercase text-slate-400">
                <th className="pb-1 pr-2 font-semibold">Op</th>
                <th className="pb-1 pr-2 font-semibold">Time</th>
                <th className="pb-1 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {ROWS.map((row) => (
                <tr key={row.op} className="border-b border-slate-50 last:border-0">
                  <td className="py-1 pr-2 font-medium text-slate-800">{row.op}</td>
                  <td className="py-1 pr-2 font-mono text-violet-800">{row.time}</td>
                  <td className="py-1 text-slate-500">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
