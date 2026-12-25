import fs from 'node:fs';
import path from 'node:path';

import type { Subpage } from '@/types/navigation';
import { importFor, type NavFile } from '@/scripts/navigation/navFile';
import { childFolder } from '@/scripts/navigation/navPaths';
import { nameGroup } from '@/scripts/navigation/groupNames';
import { renderNavFile, type NavImport, type NavItem } from '@/scripts/navigation/renderNavFile';

export type PlannedFile = { file: string; content: string; isNew: boolean };

const src = path.join(process.cwd(), 'src');

export function toImportPath(file: string): string {
  const rel = path.relative(src, file).replace(/\\/g, '/');
  return `@/${rel.replace(/\.ts$/, '')}`;
}

/** Empty files and unfinished ones (no links, no export) are safe to fill in */
function isInUse(file: string): boolean {
  if (!fs.existsSync(file)) return false;
  return /export\s+default|\bpath\s*:/.test(fs.readFileSync(file, 'utf8'));
}

/**
 * Plan the files for one group. Each group inside it gets its own file
 * one level down, and is imported back in.
 */
function planGroup(file: string, constName: string, group: Subpage, nav: NavFile): PlannedFile[] {
  const folder = childFolder(file, group);
  const used = new Set([constName, 'Subpage']);
  const imports: NavImport[] = [];
  const items: NavItem[] = [];
  const children: PlannedFile[] = [];

  for (const child of group.subpages ?? []) {
    if (!child.subpages) {
      items.push({ link: child });
      continue;
    }

    const already = importFor(nav, child);
    if (already) {
      imports.push({ name: already.name, importPath: already.importPath });
      items.push({ importName: already.name });
      used.add(already.name);
      continue;
    }

    const { constName: childConst, fileName } = nameGroup(child, folder, nav);
    const childFile = path.join(folder, `${fileName}.ts`);

    // Never write over a finished file
    if (isInUse(childFile) || children.some((c) => c.file === childFile)) {
      throw new Error(`${toImportPath(childFile)} is already in use`);
    }

    const importName = used.has(childConst) ? `${childConst}Group` : childConst;
    used.add(importName);
    imports.push({ name: importName, importPath: toImportPath(childFile) });
    items.push({ importName });
    children.push(...planGroup(childFile, childConst, child, nav));
  }

  const content = renderNavFile({ constName, menuName: group.name, imports, items });
  return [{ file, content, isNew: !fs.existsSync(file) }, ...children];
}

export function planSplit(nav: NavFile): PlannedFile[] {
  return planGroup(nav.file, nav.constName, nav.menu, nav);
}