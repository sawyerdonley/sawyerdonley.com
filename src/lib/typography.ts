/**
 * Small typographic fixes for headings and summaries rendered from data:
 * keep short hyphenated compounds ("AI-assisted", "bank-quarter") and
 * number–unit pairs ("±1 s") from breaking across lines.
 */
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const COMPOUND = /([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/gu;
export const UNIT = /(\d) (s|ms|kHz|bp|pp)\b/g;

export function tidy(text: string): string {
  return escape(text)
    .replace(UNIT, '$1\u00a0$2')
    .replace(COMPOUND, (m) => (m.length <= 20 ? `<span class="nowrap">${m}</span>` : m));
}
