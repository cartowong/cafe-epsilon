import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areaSlugs } from './areas';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    area: z.enum(areaSlugs),
    order: z.number(),
    summary: z.string(),
    // Start of the shared theorem counter, so a page split from a longer PDF keeps its numbers.
    firstNumber: z.number().int().default(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
