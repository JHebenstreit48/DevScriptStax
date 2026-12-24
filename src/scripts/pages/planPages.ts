import path from 'node:path';

import { exists, readText } from '@/scripts/shared/utils/fs';
import { componentNameFor, isGenericLeafName } from '@/scripts/shared/utils/naming';
import type { NavLeaf } from '@/scripts/shared/model/flattenNav';
import { findNote } from '@/scripts/pages/notesList';
import { pageNameFor } from '@/scripts/pages/pageFile';
import { pagesRoot } from '@/scripts/pages/pageFolders';
import { renderPage } from '@/scripts/pages/renderPage';

export type PlannedPage = { file: string; content: string; isNew: boolean; hasNote: boolean };

/** Plan the page for one menu link, or null if it already has code in it */
export function planPage(leaf: NavLeaf, file: string, notes: string[]): PlannedPage | null {
  const isNew = !exists(file);
  if (!isNew && readText(file).trim()) return null;

  const label = leaf.crumbs.at(-1)!;
  const group = leaf.crumbs.at(-2)!;

  // A note may be named after the page file or after the menu
  const pagePath = path.relative(pagesRoot, file).replace(/\\/g, '/').replace(/\.tsx$/, '');
  const labelPath = `${path.posix.dirname(pagePath)}/${componentNameFor(label)}`;
  const note = findNote(notes, pagePath) ?? findNote(notes, labelPath);

  const content = renderPage({
    componentName: componentNameFor(pageNameFor(leaf)),
    notePath: note ?? pagePath,
    title: isGenericLeafName(label) ? `${group} - ${label}` : label,
  });

  return { file, content, isNew, hasNote: !!note };
}