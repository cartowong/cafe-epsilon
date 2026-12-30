// "What's New" on the home page, newest first. Add an entry at the top of the list.
//
// - date: the day of the change, as YYYY-MM-DD.
// - title: usually the note's name; `href` makes it a link (a site path, without the leading slash).
// - html: one or two sentences. Use link() for internal links, and <i> for single letters of math.
import { url } from './url';

export interface Update {
  date: string;
  title: string;
  href?: string;
  html: string;
}

const link = (path: string, text: string) => `<a href="${url(path)}">${text}</a>`;

export const updates: Update[] = [
  {
    date: '2026-12-30',
    title: 'Area Method',
    href: 'geometry/area-method/',
    html:
      `A new ${link('geometry/area-method/#cor-interp', 'corollary')} in ${link('geometry/area-method/#common-side', 'Common Side')}: ` +
      'when <i>Q</i> moves along a segment <i>PR</i>, the area of triangle <i>QAB</i> is a weighted average of the areas of <i>PAB</i> and <i>RAB</i>. ' +
      `Drag <i>Q</i> in the diagram to see it, then try the ${link('geometry/area-method/#ex-square', 'unit square example')}.`,
  },
  {
    date: '2026-12-29',
    title: 'Four Centers of a Triangle',
    href: 'geometry/four-centers/',
    html:
      `The ${link('geometry/four-centers/#circumcenter', 'circumcenter')}, ${link('geometry/four-centers/#centroid', 'centroid')}, ` +
      `${link('geometry/four-centers/#incenter', 'incenter')} and ${link('geometry/four-centers/#orthocenter', 'orthocenter')}, ` +
      `with the ${link('geometry/four-centers/#the-euler-line', 'Euler line')} and the ${link('geometry/four-centers/#the-nine-point-circle', 'nine-point circle')}. ` +
      'The diagrams are interactive: drag a vertex and watch the centers move.',
  },
  {
    date: '2026-12-25',
    title: 'Area Method',
    href: 'geometry/area-method/',
    html:
      'The first Geometry note: turning ratios of lengths into ratios of areas and back. It proves the ' +
      `${link('geometry/area-method/#angle-bisector-theorem', 'Angle Bisector Theorem')}, ` +
      `${link('geometry/area-method/#cevas-theorem', 'Ceva’s Theorem')} and ` +
      `${link('geometry/area-method/#menelauss-theorem', 'Menelaus’s Theorem')}.`,
  },
  {
    date: '2026-12-06',
    title: 'Divisibility',
    href: 'number-theory/divisibility/',
    html:
      `A new corollary in ${link('number-theory/divisibility/#greatest-common-divisor', 'Greatest Common Divisor')}: ` +
      'dividing <i>a</i> and <i>b</i> by gcd(<i>a</i>, <i>b</i>) leaves two coprime numbers.',
  },
  {
    date: '2026-12-06',
    title: 'Congruence',
    href: 'number-theory/congruence/',
    html:
      `The ${link('number-theory/congruence/#cancellation-law-and-multiplicative-inverse', 'Cancellation Law')} now works for any common factor: ` +
      'from <i>ka</i> ≡ <i>kb</i> (mod <i>m</i>) you get <i>a</i> ≡ <i>b</i> (mod <i>m</i>/gcd(<i>k</i>, <i>m</i>)). ' +
      'A new proposition solves <i>ax</i> ≡ <i>b</i> (mod <i>m</i>) when gcd(<i>a</i>, <i>m</i>) &gt; 1. ' +
      `The ${link('number-theory/congruence/#chinese-remainder-theorem', 'Chinese Remainder Theorem')} section now opens with a motivating observation.`,
  },
  {
    date: '2026-11-29',
    title: 'Opening day',
    html:
      `Café Epsilon opens with four Number Theory notes: ${link('number-theory/divisibility/', 'Divisibility')}, ` +
      `${link('number-theory/congruence/', 'Congruence')}, ${link('number-theory/fermat-little-theorem/', 'Fermat’s Little Theorem')} ` +
      `and ${link('number-theory/euler-theorem/', 'Euler’s Theorem')}.`,
  },
];

/** "6 Dec 2026", read in UTC so the day never shifts with the build machine's time zone. */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
