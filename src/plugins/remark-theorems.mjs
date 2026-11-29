import { visit } from 'unist-util-visit';

// Numbers <Theorem> blocks and resolves <Ref> at build time, in source order,
// so the numbering matches the PDFs: one shared counter per page, starting at
// the frontmatter's `firstNumber` (default 1).
//
//   <Theorem kind="proposition" label="prop:closed" title="Name">…</Theorem>
//   <Ref to="prop:closed" />       → "Proposition 3", linked to #prop-closed
//   <Ref to="prop:closed" bare />  → "3", linked to #prop-closed

const KIND_NAMES = {
  definition: 'Definition',
  proposition: 'Proposition',
  theorem: 'Theorem',
  lemma: 'Lemma',
  corollary: 'Corollary',
  example: 'Example',
  exercise: 'Exercise',
  algorithm: 'Algorithm',
};

const isJsx = (node) => node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement';

function getAttr(node, name) {
  const attr = node.attributes.find((a) => a.type === 'mdxJsxAttribute' && a.name === name);
  if (!attr) return undefined;
  // A bare attribute (`<Ref bare />`) has the value null.
  return attr.value === null ? true : attr.value;
}

function setAttr(node, name, value) {
  node.attributes = node.attributes.filter((a) => a.name !== name);
  node.attributes.push({ type: 'mdxJsxAttribute', name, value: String(value) });
}

export const anchorId = (label) => label.replace(/[^A-Za-z0-9_-]/g, '-');

export function remarkTheorems() {
  return (tree, file) => {
    const fail = (message, node) => file.fail(`${message} (in ${file.path})`, node);
    const firstNumber = file.data.astro?.frontmatter?.firstNumber ?? 1;
    if (!Number.isInteger(firstNumber)) fail(`firstNumber must be an integer, got ${firstNumber}`);

    const labels = new Map();
    const ids = new Map(); // anchor id -> label; distinct labels like a:b and a-b share an id
    let counter = firstNumber;

    visit(tree, (node) => {
      if (!isJsx(node) || node.name !== 'Theorem') return;
      const kind = getAttr(node, 'kind');
      if (typeof kind !== 'string' || !(kind in KIND_NAMES)) {
        fail(`<Theorem> needs kind="${Object.keys(KIND_NAMES).join('|')}", got ${JSON.stringify(kind)}`, node);
      }
      const number = counter++;
      setAttr(node, 'number', number);
      const label = getAttr(node, 'label');
      if (label !== undefined) {
        if (typeof label !== 'string') fail('<Theorem> label must be a plain string', node);
        if (labels.has(label)) fail(`Duplicate label "${label}"`, node);
        const id = anchorId(label);
        if (ids.has(id)) fail(`Labels "${ids.get(id)}" and "${label}" both give the anchor id "${id}"`, node);
        ids.set(id, label);
        labels.set(label, { name: KIND_NAMES[kind], number });
        setAttr(node, 'id', id);
      }
    });

    visit(tree, (node, index, parent) => {
      if (!isJsx(node) || node.name !== 'Ref') return;
      const to = getAttr(node, 'to');
      const target = labels.get(to);
      if (!target) fail(`Unknown label "${to}" in <Ref to="${to}" />`, node);
      const text = getAttr(node, 'bare') ? String(target.number) : `${target.name} ${target.number}`;
      const link = { type: 'link', url: `#${anchorId(to)}`, children: [{ type: 'text', value: text }] };
      parent.children[index] = node.type === 'mdxJsxFlowElement' ? { type: 'paragraph', children: [link] } : link;
    });
  };
}
