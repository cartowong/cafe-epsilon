import path from 'node:path';
import { visit } from 'unist-util-visit';
import { toString } from 'mdast-util-to-string';
import GithubSlugger from 'github-slugger';
import { noteIndex } from './note-index.mjs';

// Numbers <Theorem> blocks and resolves <Ref> at build time, in source order,
// so the numbering matches the PDFs: one shared counter per page, starting at
// the frontmatter's `firstNumber` (default 1).
//
//   <Theorem kind="proposition" label="prop:closed" title="Name">…</Theorem>
//
// Within a page:
//   <Ref to="prop:closed" />       → "Proposition 3", linked to #prop-closed
//   <Ref to="prop:closed" bare />  → "3", linked to #prop-closed
//   <Ref section="orders" />       → the heading's text, linked to #orders
//
// To another note, named "<area>/<slug>", or just "<slug>" within the same area:
//   <Ref note="divisibility" />                        → its title, linked to the page
//   <Ref note="divisibility" to="prop:closed" />       → "Proposition 3", linked to that block
//   <Ref note="divisibility" section="linear-diophantine-equations" />  → the heading's text
//
// Children replace the default link text: <Ref note="divisibility">the divisibility notes</Ref>.
// The build fails on an unknown note, label or section, and on a published page linking to a draft.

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

/** The note's key, "<area>/<slug>", from its frontmatter area and file name (minus the "NN-" prefix). */
export const noteKey = (area, filePath) => `${area}/${path.basename(filePath, '.mdx').replace(/^\d+-/, '')}`;

/**
 * Numbers the <Theorem> blocks in `tree` (setting their `number` and `id`) and returns
 * label → { name, number, id }. Shared with the note index, so other pages see the same numbers.
 */
export function numberTheorems(tree, firstNumber, fail) {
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
      labels.set(label, { name: KIND_NAMES[kind], number, id });
      setAttr(node, 'id', id);
    }
  });
  return labels;
}

/**
 * Returns slug → heading text for the headings Astro gives ids to (github-slugger, in order).
 * A heading with math or components in it is left out: its id is made from the rendered HTML,
 * which this can't predict, so linking to it fails the build instead of linking to the wrong place.
 */
export function headingSlugs(tree) {
  const slugger = new GithubSlugger();
  const headings = new Map();
  visit(tree, 'heading', (node) => {
    const text = toString(node);
    const slug = slugger.slug(text);
    const plain = node.children.every((c) => c.type === 'text' || c.type === 'emphasis' || c.type === 'strong');
    if (plain) headings.set(slug, text);
  });
  return headings;
}

const list = (keys) => [...keys].map((k) => `"${k}"`).join(', ') || 'none';

export function remarkTheorems({ notesDir, base = '/' }) {
  const prefix = base.endsWith('/') ? base : `${base}/`;

  return (tree, file) => {
    const fail = (message, node) => file.fail(`${message} (in ${file.path})`, node);
    const frontmatter = file.data.astro?.frontmatter ?? {};
    const labels = numberTheorems(tree, frontmatter.firstNumber ?? 1, fail);
    const area = frontmatter.area;
    const self = area ? noteKey(area, file.path) : undefined;
    let index; // built only if this page links to another note

    visit(tree, (node, i, parent) => {
      if (!isJsx(node) || node.name !== 'Ref') return;
      const note = getAttr(node, 'note');
      const to = getAttr(node, 'to');
      const section = getAttr(node, 'section');
      for (const [name, value] of [['note', note], ['to', to], ['section', section]]) {
        if (value !== undefined && typeof value !== 'string') fail(`<Ref> ${name} must be a plain string`, node);
      }
      if (to !== undefined && section !== undefined) fail('<Ref> takes to or section, not both', node);
      if (note === undefined && to === undefined && section === undefined) fail('<Ref> needs to, section or note', node);

      // The target page: this one, or another note from the index.
      let target = { labels, headings: undefined, title: frontmatter.title, draft: frontmatter.draft };
      let href = '';
      const key = note === undefined ? self : note.includes('/') ? note : `${area}/${note}`;
      if (note !== undefined && key !== self) {
        index ??= noteIndex(notesDir);
        target = index.get(key);
        if (!target) fail(`Unknown note "${note}" in <Ref>; the notes are ${list(index.keys())}`, node);
        if (target.draft && !frontmatter.draft) fail(`<Ref> links to the draft note "${key}" from a published page`, node);
        href = `${prefix}${key}/`;
      }
      const where = note === undefined ? 'this page' : `"${key}"`;

      let text;
      if (to !== undefined) {
        const block = target.labels.get(to);
        if (!block) fail(`Unknown label "${to}" on ${where} in <Ref>`, node);
        href += `#${block.id}`;
        text = getAttr(node, 'bare') ? String(block.number) : `${block.name} ${block.number}`;
      } else if (section !== undefined) {
        target.headings ??= headingSlugs(tree);
        const heading = target.headings.get(section);
        if (heading === undefined) fail(`Unknown section "${section}" on ${where} in <Ref>; the sections are ${list(target.headings.keys())}`, node);
        href += `#${section}`;
        text = heading;
      } else {
        text = target.title;
      }

      // Children replace the default text. In a flow element they arrive wrapped in paragraphs.
      let children = node.children.flatMap((c) => (c.type === 'paragraph' ? c.children : [c]));
      if (children.length === 0) children = [{ type: 'text', value: text }];
      const link = { type: 'link', url: href, children };
      parent.children[i] = node.type === 'mdxJsxFlowElement' ? { type: 'paragraph', children: [link] } : link;
    });
  };
}
