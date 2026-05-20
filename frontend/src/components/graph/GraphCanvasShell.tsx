import type { ReactNode, RefObject } from 'react'
import { TrieComplexityOverlay } from '@/components/TrieComplexityOverlay'

type GraphCanvasShellProps = {
  children?: ReactNode
  toolbar?: ReactNode
  className?: string
  canvasRef?: RefObject<HTMLDivElement | null>
  showComplexity?: boolean
}

export function GraphCanvasShell({
  children,
  toolbar,
  className = '',
  canvasRef,
  showComplexity = true,
}: GraphCanvasShellProps) {
  return (
    <div
      ref={canvasRef}
      className={`relative h-full min-h-0 w-full overflow-hidden bg-[var(--color-surface)] shadow-inner ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(253,224,71,0.12),transparent_55%)]" />
      {showComplexity && <TrieComplexityOverlay />}
      {toolbar}
      {children}
    </div>
  )
}
