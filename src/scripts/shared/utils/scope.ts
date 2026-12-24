import { config } from '@/scripts/shared/config';
import { pascalize } from '@/scripts/shared/utils/naming';

const tabFolders = Object.values(config.sectionNameMap).map((f) => f.split('/')[0].toLowerCase());

/** "networking/Cloud/Basics.ts" -> ["networking", "cloud", "basics"] */
function toParts(text: string): string[] {
  return text
    .replace(/\\/g, '/')
    .replace(/\.tsx?$/, '')
    .split('/')
    .map((p) => pascalize(p).toLowerCase())
    .filter(Boolean);
}

/**
 * Is this path inside the part you asked for with --within?
 * - "Networking"                         one main tab
 * - "Networking/Foundations"             one topic
 * - "Networking/Foundations/Basics"      one subcategory
 * - "Networking/Cloud/Advanced.ts"       one file, and anything under it
 *
 * If it does not start with a main tab, it can match anywhere.
 */
export function inScope(path: string, within?: string): boolean {
  if (!within) return true;

  const parts = toParts(path);
  const want = toParts(within);
  const matchesAt = (start: number) => want.every((w, i) => parts[start + i] === w);

  if (tabFolders.includes(want[0])) return matchesAt(0);
  return parts.some((_, start) => matchesAt(start));
}