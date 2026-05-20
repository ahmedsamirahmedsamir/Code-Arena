import { SketchHighlight } from '@/components/sketch'

export function FormattedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <SketchHighlight key={i} type="highlight" color="#fde047" strokeWidth={1.5} padding={2}>
            <strong className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>
          </SketchHighlight>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}
