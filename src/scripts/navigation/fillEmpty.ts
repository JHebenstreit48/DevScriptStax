import fs from 'node:fs';
import path from 'node:path';

import type { Subpage } from '@/types/navigation';
import { loose } from '@/scripts/pages/pageFolders';
import type { NavFile } from '@/scripts/navigation/navFile';
import { childFolder } from '@/scripts/navigation/navPaths';
import { toImportPath, type PlannedFile } from '@/scripts/navigation/planSplit';
import { renderNavFile } from '@/scripts/navigation/renderNavFile';
import { componentNameFor } from '@/scripts/shared/utils/naming';

const LEVELS = ['basics', 'intermediate', 'advanced'];

export const isEmptyMenu = (nav: NavFile) => !nav.menu.path && !nav.menu.subpages?.length;

/** True if the names match, or are one letter off, such as "SQLite" and "SQLLite" */
function isCloseName(a: string, b: string): boolean {
  if (a === b) return true;
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  if (short.length < 5 || long.length - short.length !== 1) return false;
  return [...long].some((_, i) => long.slice(0, i) + long.slice(i + 1) === short);
}

/** Basics first, then Intermediate and Advanced, then anything else */
const order = (file: string) => {
  const level = LEVELS.indexOf(path.parse(file).name.toLowerCase());
  return level < 0 ? LEVELS.length : level;
};

/** Find finished menu files that belong in this empty menu, but that nothing uses yet */
function filesFor(nav: NavFile, finished: Set<string>, used: Set<string>): string[] {
  const folder = childFolder(nav.file, nav.menu);
  const parent = path.dirname(folder);
  if (!fs.existsSync(parent)) return [];

  return fs
    .readdirSync(parent)
    .filter((name: string) => isCloseName(loose(name), loose(path.basename(folder))))
    .flatMap((name: string) => [...finished].filter((f) => path.dirname(f) === path.join(parent, name)))
    .filter((f: string) => !used.has(f))
    .sort((a: string, b: string) => order(a) - order(b) || a.localeCompare(b));
}

/** Fill in one empty menu, or return null if there is nothing to add yet */
export function planFill(nav: NavFile, finished: Set<string>, used: Set<string>): PlannedFile | null {
  const imports = filesFor(nav, finished, used).map((file) => ({
    name: componentNameFor(path.parse(file).name),
    importPath: toImportPath(file),
  }));
  if (!imports.length) return null;

  const items = imports.map((i) => ({ importName: i.name }));
  const content = renderNavFile({ constName: nav.constName, menuName: nav.menu.name, imports, items });
  return { file: nav.file, content, isNew: false };
}

/** The menu must be the same as before, except that empty menus now have something in them */
export function onlyFilledIn(before: string, after: string): boolean {
  const matches = (a: Subpage[], b: Subpage[]): boolean =>
    a.length === b.length &&
    a.every((x, i) => {
      if (x.name !== b[i].name || x.path !== b[i].path) return false;
      const wasEmpty = !x.path && !x.subpages?.length;
      return wasEmpty || matches(x.subpages ?? [], b[i].subpages ?? []);
    });
  return matches(JSON.parse(before), JSON.parse(after));
}