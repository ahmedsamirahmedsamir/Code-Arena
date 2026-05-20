type HighlightVariant = 'body' | 'title' | 'tab' | 'tab-active'

type HighlightedTextProps = {
  text: string
  variant?: HighlightVariant
  className?: string
}

function wobble(seed: number, n: number): number {
  return ((seed * 17 + n * 31) % 7) - 3
}

function HandCircleSvg({ seed }: { seed: number }) {
  const d = [
    `M ${14 + wobble(seed, 0)},${22 + wobble(seed, 1)}`,
    `C ${18 + wobble(seed, 2)},${6 + wobble(seed, 3)} ${48 + wobble(seed, 4)},${3 + wobble(seed, 5)} 100,${5 + wobble(seed, 6)}`,
    `C ${152 + wobble(seed, 7)},${3 + wobble(seed, 8)} ${182 + wobble(seed, 9)},${7 + wobble(seed, 10)} ${186 + wobble(seed, 11)},${22 + wobble(seed, 12)}`,
    `C ${182 + wobble(seed, 13)},${34 + wobble(seed, 14)} ${152 + wobble(seed, 15)},${37 + wobble(seed, 16)} 100,${36 + wobble(seed, 17)}`,
    `C ${48 + wobble(seed, 18)},${37 + wobble(seed, 19)} ${18 + wobble(seed, 20)},${34 + wobble(seed, 21)} ${14 + wobble(seed, 22)},${22 + wobble(seed, 23)} Z`,
  ].join(' ')

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute left-[calc(-15%-8px)] top-1/2 h-[1.85em] w-[calc(130%+16px)] -translate-y-[54%] overflow-visible"
      viewBox="0 0 200 40"
      preserveAspectRatio="none"
    >
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
    </svg>
  )
}

function Emphasis({
  label,
  seed,
  variant,
}: {
  label: string
  seed: number
  variant: HighlightVariant
}) {
  if (variant === 'body') {
    return (
      <mark className="rounded-sm bg-gradient-to-b from-yellow-100/90 to-yellow-200/70 px-0.5 font-semibold text-slate-900 decoration-clone [-webkit-box-decoration-break:clone]">
        {label}
      </mark>
    )
  }

  if (variant === 'tab-active') {
    return (
      <span className="relative inline-block font-[family-name:var(--font-display)] text-[15px] font-bold leading-none tracking-tight">
        <span
          aria-hidden
          className="absolute -inset-x-0.5 bottom-0 top-[52%] -z-0 skew-x-[-2deg] rounded-sm bg-yellow-200/70"
        />
        <span className="relative z-[1]">{label}</span>
      </span>
    )
  }

  if (variant === 'tab') {
    return (
      <span className="font-[family-name:var(--font-display)] text-[14px] font-bold leading-none tracking-tight text-slate-800 transition-colors group-hover:text-slate-950">
        {label}
      </span>
    )
  }

  return (
    <span className="relative inline whitespace-nowrap px-0.5 text-slate-900">
      <span className="relative z-[1] font-bold">{label}</span>
      <span className="text-amber-600">
        <HandCircleSvg seed={seed} />
      </span>
    </span>
  )
}

/** Renders \*\*emphasized phrases\*\* with hand-drawn circles (titles) or highlighter marks (body). */
export function HighlightedText({ text, variant = 'body', className }: HighlightedTextProps) {
  let highlightIndex = 0
  const isTab = variant === 'tab' || variant === 'tab-active'

  return (
    <span className={className}>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          const label = part.slice(2, -2)
          const seed =
            label.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) +
            highlightIndex++ * 13
          return (
            <Emphasis key={`${label}-${i}`} label={label} seed={seed} variant={variant} />
          )
        }
        if (!part) return null
        if (isTab) {
          return (
            <span
              key={i}
              className={`font-hand text-[10px] font-medium leading-none tracking-wide ${
                variant === 'tab-active' ? 'opacity-80' : 'text-slate-500 group-hover:text-slate-600'
              }`}
            >
              {part}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}
