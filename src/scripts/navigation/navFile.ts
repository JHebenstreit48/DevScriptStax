import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

import type { Subpage } from '@/types/navigation';
import { resolveImport } from '@/scripts/shared/index/routeFile';

export type ImportedGroup = { name: string; importPath: string; file: string; group: Subpage };
export type NavFile = {
  file: string;
  constName: string;
  menu: Subpage;
  imported: ImportedGroup[];
  hasComments: boolean;
};

export async function loadMenu(file: string): Promise<Subpage | undefined> {
  const mod = await import(pathToFileURL(file).href);
  return mod.default?.default ?? mod.default;
}

/** Load one menu file, plus the groups it already imports from other files */
export async function readNavFile(file: string): Promise<NavFile | null> {
  const text = fs.readFileSync(file, 'utf8');
  const menu = text.trim() ? await loadMenu(file) : undefined;
  if (!menu) return null;

  const imported: ImportedGroup[] = [];
  for (const m of text.matchAll(/^import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/gm)) {
    const target = resolveImport(m[2]);
    const group = target ? await loadMenu(target) : undefined;
    if (target && group) imported.push({ name: m[1], importPath: m[2], file: target, group });
  }

  return {
    file,
    constName: text.match(/const\s+(\w+)\s*:\s*Subpage/)?.[1] ?? 'Menu',
    menu,
    imported,
    hasComments: /^\s*(\/\/|\/\*)/m.test(withoutLabels(text)),
  };
}

/** Old path notes and "---- Start ----" dividers are safe to drop once a file is split */
function withoutLabels(text: string): string {
  return text.replace(/^\s*\/\/.*\.tsx?\s*\n/, '').replace(/^\s*\/\/\s*-{3,}.*$/gm, '');
}

const same = (a: Subpage, b: Subpage) => JSON.stringify(a) === JSON.stringify(b);

/** Find the import that a group came from, or undefined if it is written inline */
export function importFor(nav: NavFile, group: Subpage): ImportedGroup | undefined {
  return nav.imported.find((i) => same(i.group, group));
}

export function inlineGroups(nav: NavFile): Subpage[] {
  return (nav.menu.subpages ?? []).filter((s) => s.subpages && !importFor(nav, s));
}