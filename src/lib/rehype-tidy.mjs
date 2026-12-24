// Rehype plugin: applies the same no-break rules as src/lib/typography.ts to Markdown text.
const COMPOUND = /([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/gu;
const UNIT = /(\d) (s|ms|kHz|bp|pp)\b/g;
const SKIP = new Set(['code', 'pre', 'a', 'script', 'style']);

function split(value) {
  const text = value.replace(UNIT, '$1\u00a0$2');
  const out = [];
  let last = 0;
  for (const m of text.matchAll(COMPOUND)) {
    if (m[0].length > 20) continue;
    if (m.index > last) out.push({ type: 'text', value: text.slice(last, m.index) });
    out.push({ type: 'element', tagName: 'span', properties: { className: ['nowrap'] }, children: [{ type: 'text', value: m[0] }] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
  return out;
}

function walk(node) {
  if (!node.children) return;
  const next = [];
  for (const child of node.children) {
    if (child.type === 'text') next.push(...split(child.value));
    else {
      // Code blocks can scroll sideways on phones, so they must be reachable by keyboard.
      if (child.tagName === 'pre') child.properties = { ...child.properties, tabIndex: 0 };
      if (!(child.type === 'element' && SKIP.has(child.tagName))) walk(child);
      next.push(child);
    }
  }
  node.children = next;
}

export default function rehypeTidy() {
  return (tree) => walk(tree);
}
