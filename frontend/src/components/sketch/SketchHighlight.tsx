import { RoughNotation } from 'react-rough-notation'
import type { ReactNode } from 'react'

type HighlightType = 'underline' | 'box' | 'circle' | 'highlight' | 'strike-through' | 'crossed-off' | 'bracket'

type SketchHighlightProps = {
  children: ReactNode
  type?: HighlightType
  color?: string
  strokeWidth?: number
  padding?: number
  animate?: boolean
  show?: boolean
}

export function SketchHighlight({
  children,
  type = 'highlight',
  color = '#fde047',
  strokeWidth = 2,
  padding = 4,
  animate = true,
  show = true,
}: SketchHighlightProps) {
  return (
    <RoughNotation
      type={type}
      color={color}
      strokeWidth={strokeWidth}
      padding={padding}
      animate={animate}
      show={show}
    >
      {children}
    </RoughNotation>
  )
}
