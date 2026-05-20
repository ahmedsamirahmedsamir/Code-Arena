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
      <p className="border-b border-dashed border-violet-200/80 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-violet-900">
        Memorize this
      </p>
      <p className="px-2 py-1 text-[10px] leading-snug text-violet-900/90">{hint}</p>
      <div className="px-2 pb-1.5">
        <SketchHighlight type="box" color="#7c3aed" strokeWidth={1.25} padding={2} animate>
          <div className="inline-block w-fit max-w-full rounded-sm bg-violet-50/70">
            <Suspense
              fallback={
                <pre className="overflow-x-auto px-1.5 py-0.5 font-mono text-[10px] leading-snug text-slate-700">
                  {memorize}
                </pre>
              }
            >
              <LazyHighlighter code={memorize} language={language} compact />
            </Suspense>
          </div>
        </SketchHighlight>
      </div>
    </SketchBox>
  )
}
