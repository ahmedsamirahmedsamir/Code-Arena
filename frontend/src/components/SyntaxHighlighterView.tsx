import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'

export function SyntaxHighlighterView({
  code,
  language,
  compact = false,
  size = compact ? 'compact' : 'default',
}: {
  code: string
  language: string
  /** @deprecated prefer `size="compact"` */
  compact?: boolean
  size?: 'default' | 'compact' | 'large'
}) {
  const resolvedSize = compact ? 'compact' : size
  const styles = {
    compact: { padding: '0.15rem 0.3rem', fontSize: '0.6rem', lineHeight: 1.3 },
    default: { padding: '0.65rem 0.75rem', fontSize: '0.75rem', lineHeight: 1.45 },
    large: { padding: '0.85rem 1rem', fontSize: '0.875rem', lineHeight: 1.55 },
  }[resolvedSize]

  const highlighter = (
    <SyntaxHighlighter
      language={language}
      style={oneLight}
      PreTag={resolvedSize === 'compact' ? 'div' : 'pre'}
      customStyle={{
        margin: 0,
        padding: styles.padding,
        background: 'transparent',
        fontSize: styles.fontSize,
        lineHeight: styles.lineHeight,
        fontFamily: 'var(--font-mono)',
        ...(resolvedSize === 'compact' ? { display: 'inline-block', width: 'auto' } : {}),
      }}
    >
      {code}
    </SyntaxHighlighter>
  )

  if (resolvedSize === 'compact') {
    return <div className="inline-block w-fit max-w-full">{highlighter}</div>
  }

  return highlighter
}
