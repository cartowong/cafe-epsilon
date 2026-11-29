// Keeps inline math together with the punctuation that touches it, so a line never starts with a
// "," or ".)" left over from the formula before it, and never ends with a "(" whose formula went to
// the next line.
//
// Why it needs DOM surgery: KaTeX draws a formula as a row of inline-block boxes (`.katex-base`), and
// Chrome allows a line break after an inline-block whatever `white-space` or word joiners say. So the
// punctuation moves inside the formula, into a `white-space: nowrap` span (`.math-join`) together with
// the formula's last box (or its first box, for an opening bracket). The other boxes are untouched, so a
// long formula can still wrap between them as before.
//
//   <span class="katex">
//     <span class="math-punct-sr">(</span>                (hidden twins for screen readers)
//     <span class="katex-mathml">…</span>                 (what screen readers read)
//     <span class="katex-html" aria-hidden="true">
//       <span class="math-join"><span class="math-punct">(</span><span class="katex-base">…</span></span>
//       <span class="katex-base">…</span> …
//       <span class="math-join"><span class="katex-base">…</span><span class="math-punct">,</span></span>
//     </span>
//     <span class="math-punct-sr">,</span>
//   </span>
//
// The visible punctuation is inside the aria-hidden part, so each `.math-punct` has a visually hidden
// twin outside it (`.math-punct-sr`). `.math-punct` resets KaTeX's font back to the body text's
// (see global.css). Runs after rehype-katex.

const BEFORE = /[(\[“‘]+$/u; // opening punctuation directly before a formula
const AFTER = /^[,.;:!?)\]’”]+/u; // closing punctuation directly after a formula

function hasClass(node, name) {
  const c = node?.properties?.className;
  return Array.isArray(c) ? c.includes(name) : typeof c === 'string' && c.split(' ').includes(name);
}

const isInlineMath = (node) => node?.type === 'element' && node.tagName === 'span' && hasClass(node, 'katex');
const span = (className, children) => ({ type: 'element', tagName: 'span', properties: { className: [className] }, children });
const punct = (value) => span('math-punct', [{ type: 'text', value }]);
const punctSr = (value) => span('math-punct-sr', [{ type: 'text', value }]);

// Moves the punctuation into the formula. Returns false, changing nothing, if the formula has an unexpected shape.
function join(katex, before, after) {
  const html = katex.children.find((c) => hasClass(c, 'katex-html'));
  if (!html || html.children.length === 0 || !html.children.every((c) => hasClass(c, 'katex-base'))) return false;

  const kids = html.children;
  const first = kids[0];
  const last = kids[kids.length - 1];
  if (first === last) {
    kids[0] = span('math-join', [...(before ? [punct(before)] : []), first, ...(after ? [punct(after)] : [])]);
  } else {
    if (before) kids[0] = span('math-join', [punct(before), first]);
    if (after) kids[kids.length - 1] = span('math-join', [last, punct(after)]);
  }
  if (before) katex.children.unshift(punctSr(before));
  if (after) katex.children.push(punctSr(after));
  return true;
}

function joinChildren(parent) {
  const kids = parent.children;
  for (let i = 0; i < kids.length; i++) {
    if (!isInlineMath(kids[i])) continue;
    const prev = kids[i - 1];
    const next = kids[i + 1];
    const before = prev?.type === 'text' ? prev.value.match(BEFORE)?.[0] : undefined;
    const after = next?.type === 'text' ? next.value.match(AFTER)?.[0] : undefined;
    if (!(before || after) || !join(kids[i], before, after)) continue;
    if (before) prev.value = prev.value.slice(0, -before.length);
    if (after) next.value = next.value.slice(after.length);
  }
  parent.children = kids.filter((k) => !(k.type === 'text' && k.value === ''));
}

function walk(node) {
  if (!node.children) return;
  // Don't look inside formulas or display math.
  if (node.type === 'element' && (hasClass(node, 'katex') || hasClass(node, 'katex-display'))) return;
  joinChildren(node);
  for (const child of node.children) walk(child);
}

export function rehypeMathPunctuation() {
  return (tree) => walk(tree);
}
