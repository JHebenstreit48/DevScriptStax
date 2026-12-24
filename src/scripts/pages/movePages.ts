import fs from 'node:fs';
import path from 'node:path';

import { exists, readText, writeText } from '@/scripts/shared/utils/fs';
import { allRouteFiles, buildRouteIndex, type IndexedRoute } from '@/scripts/shared/index/routeIndex';
import type { locateLinks } from '@/scripts/pages/pageFile';
import { depth, pagesRoot } from '@/scripts/pages/pageFolders';

export type Move = { urlPath: string; from: string; to: string };

type Links = ReturnType<typeof locateLinks>;

const importPath = (file: string) =>
  `@/pages/mainTabs/${path.relative(pagesRoot, file).replace(/\\/g, '/').replace(/\.tsx$/, '')}`;

/** Find pages that have more or fewer folders around them than the menu does */
export function planMoves(links: Links, routes: Map<string, IndexedRoute>): Move[] {
  return links.flatMap(({ leaf, pageFsPath }) => {
    const from = routes.get(leaf.urlPath)?.pageFile;
    if (!from || depth(from) === depth(pageFsPath)) return [];

    // Only the folder changes. The file keeps its name.
    const to = path.join(path.dirname(pageFsPath), path.basename(from));
    return exists(to) ? [] : [{ urlPath: leaf.urlPath, from, to }];
  });
}

/** Move the pages and update the routes that open them. Undoes everything if a route breaks. */
export function applyMoves(moves: Move[]) {
  const before = new Map<string, string>();

  for (const { from, to } of moves) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
  }

  for (const file of allRouteFiles()) {
    const text = readText(file);
    let updated = text;
    for (const { from, to } of moves) {
      for (const quote of [`'`, `"`]) {
        const old = `${quote}${importPath(from)}${quote}`;
        updated = updated.split(old).join(`${quote}${importPath(to)}${quote}`);
      }
    }
    if (updated === text) continue;
    before.set(file, text);
    writeText(file, updated);
  }

  const routes = buildRouteIndex();
  const broken = moves.filter((m) => routes.get(m.urlPath)?.pageFile !== m.to);
  if (!broken.length) return;

  for (const [file, text] of before) writeText(file, text);
  for (const { from, to } of moves) fs.renameSync(to, from);
  throw new Error(`Moves were undone. These routes would break:\n${broken.map((m) => m.urlPath).join('\n')}`);
}