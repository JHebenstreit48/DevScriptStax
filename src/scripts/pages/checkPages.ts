import fs from 'node:fs';
import path from 'node:path';

import { inScope } from '@/scripts/shared/utils/scope';
import { buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { pagesRoot } from '@/scripts/pages/pageFolders';

export type PageCheck = {
  total: number;
  empty: string[]; // files with nothing in them
  noRoute: string[]; // finished pages that no route opens
};

function allPages(dir = pagesRoot): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e: fs.Dirent) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return allPages(full);
    return e.name.endsWith('.tsx') ? [full] : [];
  });
}

/** Find page files that are empty, or that no route uses yet */
export function checkPages(within?: string): PageCheck {
  const rel = (file: string) => path.relative(pagesRoot, file).replace(/\\/g, '/');
  const files = allPages().filter((f) => inScope(rel(f), within));

  const isEmpty = (file: string) => !fs.readFileSync(file, 'utf8').trim();
  const routed = new Set([...buildRouteIndex().values()].map((r) => r.pageFile));

  return {
    total: files.length,
    empty: files.filter(isEmpty).map(rel),
    noRoute: files.filter((f) => !isEmpty(f) && !routed.has(f)).map(rel),
  };
}