import { lazy, Suspense, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { CollapsedCodeSection } from '@/components/CollapsedCodeSection'
import { MemorizeSection } from '@/components/MemorizeSection'
import { SketchBox } from '@/components/sketch'
import { WiredSketchButton } from '@/components/wired'

const LazyHighlighter = lazy(() =>
  import('./SyntaxHighlighterView').then((m) => ({ default: m.SyntaxHighlighterView })),
)

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
  memorize?: string
  memorizeHint?: string
  /** Collapsed shared foundation shown above the example-specific code */
  foundationCode?: { title: string; code: string }
  /** Full source copied to clipboard — defaults to `code` */
  copyCode?: string
}

export function CodeBlock({
  code,
  language = 'go',
  title,
  memorize,
  memorizeHint,
  foundationCode,
  copyCode,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const clipboardText = copyCode ?? code

  async function copy() {
    await navigator.clipboard.writeText(clipboardText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-0">
      {memorize && memorizeHint ? (
        <MemorizeSection memorize={memorize} hint={memorizeHint} language={language} />
      ) : null}

      {foundationCode ? (
        <CollapsedCodeSection
          title={foundationCode.title}
          code={foundationCode.code}
          language={language}
        />
      ) : null}

      <SketchBox fill="#f8fafc" stroke="#64748b" seed={300} padding="0" roughness={1.4}>
        <div className="flex items-center justify-between border-b-2 border-dashed border-slate-200 px-2.5 py-1.5">
          <span className="font-hand text-xs font-bold text-slate-500">{title ?? language}</span>
          <WiredSketchButton elevation={1} className="font-hand" onClick={copy}>
            <span className="inline-flex items-center gap-1 px-1 text-sm">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </span>
          </WiredSketchButton>
        </div>
        <Suspense
          fallback={
            <pre className="overflow-x-auto p-4 font-mono text-xs text-slate-700">{code}</pre>
          }
        >
          <div className="overflow-x-auto">
            <LazyHighlighter code={code} language={language} />
          </div>
        </Suspense>
      </SketchBox>
    </div>
  )
}
