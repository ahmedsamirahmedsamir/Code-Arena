/** Drop blank lines so snippets stay tight in the UI. */
export function compactCode(code: string): string {
  return code
    .split('\n')
    .filter((line) => line.trim() !== '')
    .join('\n')
}
