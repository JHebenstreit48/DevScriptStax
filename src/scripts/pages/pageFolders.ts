import fs from 'node:fs';
import path from 'node:path';

import { config } from '@/scripts/shared/config';
import type { NavLeaf } from '@/scripts/shared/model/flattenNav';
import { derive } from '@/scripts/shared/model/derive';
import type { IndexedRoute } from '@/scripts/shared/index/routeIndex';

export const pagesRoot = path.join(process.cwd(), config.pagesRoot);

const key = (crumbs: string[]) => crumbs.join(' > ');

/** How many folders deep a path is */
export const depth = (dir: string) => dir.split(path.sep).length;

/** Ignore capitals and "And" when comparing names */
export const loose = (name: string) =>
  name.replace(/And(?=[A-Z])/g, '').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

/** Find a folder (or a file with this ending) that already exists under any of these names */
export function findExisting(dir: string, names: string[], ending = ''): string | undefined {
  const entries: string[] = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const want = names.map(loose);
  return entries.find((e) => path.extname(e) === ending && want.includes(loose(path.parse(e).name)));
}

/**
 * Learn which folder each menu group really uses, by looking at pages that already work.
 * This way "Static & Dynamic Routing" finds the folder named "StaticAndDynamic".
 */
export function learnFolders(leaves: NavLeaf[], routes: Map<string, IndexedRoute>) {
  const folders = new Map<string, string>();

  for (const leaf of leaves) {
    const page = routes.get(leaf.urlPath)?.pageFile;
    if (!page) continue;

    // Skip pages that are nested differently than the menu. movePages.ts moves those.
    let dir = path.dirname(page);
    const { pageFsPath, sectionFolder, topicFolder } = derive(leaf);
    if (depth(dir) !== depth(path.dirname(pageFsPath))) continue;

    // Skip links that open a page from another topic
    const topicDir = path.join(pagesRoot, sectionFolder, topicFolder);
    if (!loose(dir).startsWith(loose(topicDir))) continue;

    // Walk up from the page's group, but stop at the topic
    for (let n = leaf.crumbs.length - 1; n > 2; n--) {
      const group = key(leaf.crumbs.slice(0, n));
      if (!folders.has(group)) folders.set(group, dir);
      dir = path.dirname(dir);
    }
  }

  return (crumbs: string[]) => folders.get(key(crumbs));
}