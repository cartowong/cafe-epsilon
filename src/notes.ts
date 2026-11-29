import { getCollection, type CollectionEntry } from 'astro:content';
import type { AreaSlug } from './areas';

export type Note = CollectionEntry<'notes'>;

// The URL slug is the file name without its "NN-" ordering prefix.
export const noteSlug = (note: Note) => note.id.split('/').pop()!.replace(/^\d+-/, '');

/** Published notes of an area (drafts too, in dev), in order. */
export async function getNotes(area: AreaSlug) {
  const notes = await getCollection('notes', (n) => n.data.area === area && (import.meta.env.DEV || !n.data.draft));
  return notes.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
