import type { ReactNode } from 'react'

type IllustrationCodeSplitProps = {
  illustration: ReactNode
  code: ReactNode
  className?: string
  /** Equal 50/50 width on desktop (default: fixed-width code column) */
  equalSplit?: boolean
}

export function IllustrationCodeSplit({
  illustration,
  code,
  className = '',
  equalSplit = false,
}: IllustrationCodeSplitProps) {
  return (
    <div
      className={`flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_4px_16px_rgba(15,23,42,0.05)] lg:flex-row ${className}`}
    >
      <section
        aria-label="Illustration"
        className={`relative flex min-h-0 min-w-0 flex-col overflow-hidden bg-[var(--color-surface)] ${
          equalSplit ? 'min-h-[min(50vh,380px)] flex-1 lg:min-h-0 lg:basis-1/2 lg:flex-none' : 'flex-1'
        }`}
      >
        {illustration}
      </section>

      <div
        className="hidden shrink-0 bg-gradient-to-b from-slate-200/30 via-slate-300/70 to-slate-200/30 lg:block lg:w-px"
        role="separator"
        aria-orientation="vertical"
      />

      <div
        className="h-px shrink-0 bg-slate-200/80 lg:hidden"
        role="separator"
        aria-orientation="horizontal"
      />

      <section
        aria-label="Code"
        className={`flex min-h-0 flex-col overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white lg:border-t-0 ${
          equalSplit
            ? 'min-h-[min(50vh,380px)] w-full flex-1 lg:min-h-0 lg:basis-1/2 lg:flex-none'
            : 'w-full shrink-0 lg:w-96 xl:w-[28rem] 2xl:w-[32rem]'
        }`}
      >
        {code}
      </section>
    </div>
  )
}
