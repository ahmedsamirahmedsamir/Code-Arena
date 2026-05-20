import type { ReactNode } from 'react'
import { WiredButton, WiredIconButton, WiredSearchInput } from './lit-components'

type WiredSketchButtonProps = {
  children: ReactNode
  elevation?: number
  disabled?: boolean
  className?: string
  onClick?: () => void
}

export function WiredSketchButton({ children, onClick, ...rest }: WiredSketchButtonProps) {
  return (
    <WiredButton {...rest} onClick={onClick}>
      {children}
    </WiredButton>
  )
}

type WiredSketchIconButtonProps = {
  children: ReactNode
  className?: string
  onClick?: () => void
  'aria-label'?: string
}

export function WiredSketchIconButton({ children, onClick, ...rest }: WiredSketchIconButtonProps) {
  return (
    <WiredIconButton {...rest} onClick={onClick}>
      {children}
    </WiredIconButton>
  )
}

type WiredSketchSearchInputProps = {
  placeholder?: string
  value?: string
  className?: string
  onChange?: (value: string) => void
}

export function WiredSketchSearchInput({ onChange, value, ...rest }: WiredSketchSearchInputProps) {
  return (
    <WiredSearchInput
      {...rest}
      {...({ value, onChange: (e: Event) => onChange?.((e.target as HTMLInputElement).value) } as object)}
    />
  )
}
