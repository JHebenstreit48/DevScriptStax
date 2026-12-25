import fs from 'node:fs';
import path from 'node:path';

import { pagesRoot } from '@/scripts/pages/pageFolders';

type Changes = { added: string[]; removed: string[] };

/** Find folders that will have no files in them once the changes are made */
export function findEmptyFolders({ added, removed }: Changes): string[] {
  const gone = new Set(removed);
  const empty: string[] = [];

  const isEmpty = (dir: string): boolean => {
    const inside: string[] = [];
    let hasFiles = added.some((f) => f.startsWith(dir + path.sep));

    for (const e of fs.readdirSync(dir, { withFileTypes: true }) as fs.Dirent[]) {
      const full = path.join(dir, e.name);
      if (!e.isDirectory()) hasFiles ||= !gone.has(full);
      else if (isEmpty(full)) inside.push(full);
      else hasFiles = true;
    }

    // If this whole folder is empty, its parent lists it instead
    if (hasFiles) empty.push(...inside);
    return !hasFiles;
  };

  isEmpty(pagesRoot);
  return empty;
}

/** Remove folders, but only if there are no files anywhere inside them */
export function removeEmptyFolders(folders: string[]) {
  const remove = (dir: string) => {
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      if (fs.statSync(full).isDirectory()) remove(full);
    }
    // rmdir refuses to delete a folder that still has a file in it
    fs.rmdirSync(dir);
  };
  folders.forEach(remove);
}