import { lazy, Suspense, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SketchBox } from '@/components/sketch'

const LazyHighlighter = lazy(() =>
  import('./SyntaxHighlighterView').then((m) => ({ default: m.SyntaxHighlighterView })),
)

type CollapsedCodeSectionProps = {
  title: string
  code: string
  language?: string
  defaultOpen?: boolean
}

export function CollapsedCodeSection({
  title,
  code,
  language = 'go',
  defaultOpen = false,
}: CollapsedCodeSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <SketchBox
      fill="#f1f5f9"
      stroke="#94a3b8"
      seed={302}
      padding="0"
      roughness={1.35}
      className="border-b-2 border-dashed border-slate-200"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center gap-2 px-3 py-2 text-left transition-colors hover:bg-slate-100/80"
      >
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
        <span className="font-hand text-[11px] font-bold text-slate-600">{title}</span>
        <span className="ml-auto font-mono text-[9px] text-slate-400">{open ? '▲' : '▼'}</span>
      </button>
      {open ? (
        <div className="border-t border-dashed border-slate-200">
          <Suspense
            fallback={
              <pre className="overflow-x-auto p-4 font-mono text-xs text-slate-700">{code}</pre>
            }
          >
            <div className="overflow-x-auto">
              <LazyHighlighter code={code} language={language} />
            </div>
          </Suspense>
        </div>
      ) : null}
    </SketchBox>
  )
}
