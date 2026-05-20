function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Imperfect hand-drawn oval — viewBox 0 0 200 40, stretches with the span. */
function handCircleSvg(seed: number): string {
  const wobble = (n: number) => ((seed * 17 + n * 31) % 7) - 3
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;left:calc(-15% - 10px);top:50%;width:calc(130% + 21px);height:1.85em;transform:translateY(-54%);pointer-events:none;overflow:visible" viewBox="0 0 200 40" preserveAspectRatio="none"><path d="M ${14 + wobble(0)},${22 + wobble(1)} C ${18 + wobble(2)},${6 + wobble(3)} ${48 + wobble(4)},${3 + wobble(5)} 100,${5 + wobble(6)} C ${152 + wobble(7)},${3 + wobble(8)} ${182 + wobble(9)},${7 + wobble(10)} ${186 + wobble(11)},${22 + wobble(12)} C ${182 + wobble(13)},${34 + wobble(14)} ${152 + wobble(15)},${37 + wobble(16)} 100,${36 + wobble(17)} C ${48 + wobble(18)},${37 + wobble(19)} ${18 + wobble(20)},${34 + wobble(21)} ${14 + wobble(22)},${22 + wobble(23)} Z" fill="none" stroke="#d97706" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/></svg>`
}

function circleHighlightSpan(label: string, seed: number): string {
  return `<span style="position:relative;display:inline;padding:0 3px;white-space:nowrap"><span style="position:relative;z-index:1;font-weight:600;color:#1e293b">${label}</span>${handCircleSvg(seed)}</span>`
}

/** Wraps \*\*important phrases\*\* in hand-drawn circle markup for concept definition nodes. */
export function formatConceptDefinition(text: string): string {
  let highlightIndex = 0
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const label = escapeHtml(part.slice(2, -2))
        const seed = label.split('').reduce((a, c) => a + c.charCodeAt(0), 0) + highlightIndex++ * 13
        return circleHighlightSpan(label, seed)
      }
      return escapeHtml(part)
    })
    .join('')
}
