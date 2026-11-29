import fs from 'node:fs';
import path from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import remarkMath from 'remark-math';
import { parse as parseYaml } from 'yaml';
import { numberTheorems, headingSlugs, noteKey } from './remark-theorems.mjs';

// Index of every note, for <Ref note="…">: key "<area>/<slug>" → { title, draft, labels, headings }.
// Each file is parsed with the same numbering code as the page itself, and cached by mtime.
// In `npm run dev`, a page linking to another note won't refresh when that note changes; reload the server.

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkMath);
const cache = new Map(); // file → { mtimeMs, entry }

function readNote(file) {
  const source = fs.readFileSync(file, 'utf8');
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
  const frontmatter = match ? parseYaml(match[1]) ?? {} : {};
  const tree = parser.parse(match ? source.slice(match[0].length) : source);
  const fail = (message) => {
    throw new Error(`${message} (in ${file})`);
  };
  return {
    key: noteKey(frontmatter.area, file),
    title: frontmatter.title,
    draft: frontmatter.draft === true,
    labels: numberTheorems(tree, frontmatter.firstNumber ?? 1, fail),
    headings: headingSlugs(tree),
  };
}

export function noteIndex(notesDir) {
  const index = new Map();
  for (const name of fs.readdirSync(notesDir, { recursive: true })) {
    if (!name.endsWith('.mdx')) continue;
    const file = path.join(notesDir, name);
    const { mtimeMs } = fs.statSync(file);
    let cached = cache.get(file);
    if (cached?.mtimeMs !== mtimeMs) {
      cached = { mtimeMs, entry: readNote(file) };
      cache.set(file, cached);
    }
    const { key, ...entry } = cached.entry;
    if (index.has(key)) throw new Error(`Two notes have the key "${key}": ${index.get(key).file} and ${file}`);
    index.set(key, { ...entry, file });
  }
  return index;
}
