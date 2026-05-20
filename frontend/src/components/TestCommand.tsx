import { useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { SketchBox } from '@/components/sketch'
import { WiredSketchIconButton } from '@/components/wired'

export function TestCommand({ backendPath }: { backendPath: string }) {
  const problemDir = backendPath.replace(/^backend\//, '')
  const cmd = `make test-problem PROBLEM=${problemDir}`
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(cmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <SketchBox fill="#1e293b" stroke="#0f172a" seed={320} padding="1rem" className="mt-4">
      <div className="mb-2 flex items-center gap-2">
        <Terminal className="h-3.5 w-3.5 text-[var(--color-marker-yellow)]" />
        <span className="font-hand text-sm font-bold text-slate-400">Run tests</span>
      </div>
      <div className="flex items-start justify-between gap-2">
        <code className="break-all font-mono text-xs text-[var(--color-marker-blue)]">{cmd}</code>
        <WiredSketchIconButton
          className="shrink-0"
          onClick={copy}
          aria-label="Copy command"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
        </WiredSketchIconButton>
      </div>
    </SketchBox>
  )
}
