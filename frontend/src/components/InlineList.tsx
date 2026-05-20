import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export type InlineListItem = {
  key: string
  label: string
  href?: string
  title?: string
}

type InlineListProps = {
  items: InlineListItem[]
  className?: string
}

/** Quiet inline sequence — no boxes, arrows, or shadows. */
export function InlineList({ items, className = '' }: InlineListProps) {
  if (items.length === 0) return null

  return (
    <p className={`text-sm leading-relaxed text-slate-600 ${className}`}>
      {items.map((item, i) => (
        <Fragment key={item.key}>
          {i > 0 && <span className="text-slate-300"> · </span>}
          {item.href ? (
            <Link
              to={item.href}
              title={item.title}
              className="text-slate-700 underline-offset-2 hover:text-blue-800 hover:underline"
            >
              {item.label}
            </Link>
          ) : (
            <span title={item.title}>{item.label}</span>
          )}
        </Fragment>
      ))}
    </p>
  )
}
