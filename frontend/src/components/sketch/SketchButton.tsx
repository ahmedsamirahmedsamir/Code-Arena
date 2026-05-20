import type { ReactNode } from 'react'
import { WiredSketchButton } from '@/components/wired'

type SketchButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
  elevation?: number
}

const elevations = { primary: 3, secondary: 2, ghost: 1 } as const

export function SketchButton({
  children,
  variant = 'primary',
  className = '',
  onClick,
  elevation,
}: SketchButtonProps) {
  const el = elevation ?? elevations[variant]

  return (
    <WiredSketchButton
      elevation={el}
      className={`font-hand transition-transform hover:-translate-y-0.5 ${className}`}
      onClick={onClick}
    >
      <span className="font-hand inline-flex items-center gap-2 px-1 text-base font-bold">{children}</span>
    </WiredSketchButton>
  )
}
