import { config } from '@/scripts/shared/config';
import { loose } from '@/scripts/pages/pageFolders';

const looseParts = (p: string) => p.split('/').map(loose);

/** Get the list of notes that are already written, from the back end repo */
export async function loadNotes(): Promise<string[]> {
  try {
    const response = await fetch(config.notesList);
    if (!response.ok) throw new Error(String(response.status));
    const notes = (await response.json()) as Array<{ path: string }>;
    return notes.map((n) => n.path);
  } catch (error) {
    throw new Error(`Could not load the list of notes. Are you online? (${error})`);
  }
}

/** The subject of a note is everything before Basics or Advanced: "BackEnd/Databases/MySQL" */
function subjectOf(parts: string[]): string {
  const level = parts.findIndex((p) => ['basics', 'intermediate', 'advanced'].includes(p));
  return parts.slice(0, level > 0 ? level : -1).join('/');
}

/**
 * Find the finished note for a page, even if its folder is named a little differently.
 * The subject and the note name must match, and there can only be one match.
 */
export function findNote(notes: string[], pagePath: string): string | undefined {
  const want = looseParts(pagePath);

  const exact = notes.find((n) => looseParts(n).join('/') === want.join('/'));
  if (exact) return exact;

  const similar = notes.filter((n) => {
    const parts = looseParts(n);
    return subjectOf(parts) === subjectOf(want) && parts.at(-1) === want.at(-1);
  });
  const isCommonName = ['introduction', 'overview', 'basics'].includes(want.at(-1)!);
  return similar.length === 1 && !isCommonName ? similar[0] : undefined;
}