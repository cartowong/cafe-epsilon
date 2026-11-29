// The four areas, in display order. Topics come from the "notes" collection.
export const areas = [
  { slug: 'number-theory', name: 'Number Theory', blurb: 'Divisibility, congruences, and the theorems of Fermat and Euler.' },
  { slug: 'algebra', name: 'Algebra', blurb: 'Equations, inequalities, polynomials and functions.' },
  { slug: 'combinatorics', name: 'Combinatorics', blurb: 'Counting, probability and clever bijections.' },
  { slug: 'geometry', name: 'Geometry', blurb: 'Triangles, circles, areas and angles.' },
] as const;

export type AreaSlug = (typeof areas)[number]['slug'];

export const areaSlugs = areas.map((a) => a.slug) as [AreaSlug, ...AreaSlug[]];
