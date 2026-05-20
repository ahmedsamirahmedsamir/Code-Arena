import { lazy, Suspense } from 'react'
import { SketchBox, SketchHighlight } from '@/components/sketch'

const LazyHighlighter = lazy(() =>
  import('./SyntaxHighlighterView').then((m) => ({ default: m.SyntaxHighlighterView })),
)

type MemorizeSectionProps = {
  memorize: string
  hint: string
  language?: string
}

export function MemorizeSection({ memorize, hint, language = 'go' }: MemorizeSectionProps) {
  return (
    <SketchBox
      fill="#faf5ff"
      stroke="#a78bfa"
      seed={301}
      padding="0"
      roughness={1.5}
      className="border-b-2 border-dashed border-violet-200"
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-violet-200/80 px-3 py-1.5">
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-violet-900">
          Memorize
        </p>
        <p className="text-right text-[11px] leading-snug text-violet-800/80">{hint}</p>
      </div>
      <div className="px-3 py-2.5">
        <SketchHighlight type="box" color="#7c3aed" strokeWidth={1.5} padding={3} animate>
          <div className="w-full max-w-full rounded-sm bg-violet-50/70">
            <Suspense
              fallback={
                <pre className="overflow-x-auto px-2 py-1.5 font-mono text-sm text-slate-700">{memorize}</pre>
              }
            >
              <LazyHighlighter code={memorize} language={language} size="large" />
            </Suspense>
          </div>
        </SketchHighlight>
      </div>
    </SketchBox>
  )
}
