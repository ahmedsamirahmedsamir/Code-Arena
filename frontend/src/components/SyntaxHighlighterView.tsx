import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'

export function SyntaxHighlighterView({
  code,
  language,
  compact = false,
}: {
  code: string
  language: string
  compact?: boolean
}) {
  const highlighter = (
    <SyntaxHighlighter
      language={language}
      style={oneLight}
      PreTag={compact ? 'div' : 'pre'}
      customStyle={{
        margin: 0,
        padding: compact ? '0.15rem 0.3rem' : '0.65rem 0.75rem',
        background: 'transparent',
        fontSize: compact ? '0.6rem' : '0.75rem',
        lineHeight: compact ? 1.3 : 1.45,
        fontFamily: 'var(--font-mono)',
        ...(compact ? { display: 'inline-block', width: 'auto' } : {}),
      }}
    >
      {code}
    </SyntaxHighlighter>
  )

  if (compact) {
    return <div className="inline-block w-fit max-w-full">{highlighter}</div>
  }

  return highlighter
}
