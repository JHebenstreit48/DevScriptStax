import path from 'node:path';

import { componentNameFor, newFileNameFor } from '@/scripts/shared/utils/naming';
import { readableName } from '@/scripts/shared/utils/readableName';
import { derive } from '@/scripts/shared/model/derive';
import type { NavLeaf } from '@/scripts/shared/model/flattenNav';
import type { IndexedRoute } from '@/scripts/shared/index/routeIndex';
import { findExisting, learnFolders, pagesRoot } from '@/scripts/pages/pageFolders';

type FolderOf = ReturnType<typeof learnFolders>;

/** The folder for a page. Existing folders are reused, and new ones are camelCase. */
function folderFor({ crumbs, urlPath }: NavLeaf, folderOf: FolderOf): string {
  const url = urlPath.split('/').filter(Boolean);
  const derived = derive({ crumbs, urlPath });

  // Start at the tab folder, then go down one menu level at a time
  let dir = path.join(pagesRoot, derived.sectionFolder);

  for (let n = 1; n < crumbs.length - 1; n++) {
    const known = folderOf(crumbs.slice(0, n + 1));
    if (known) {
      dir = known;
      continue;
    }

    const name = readableName(crumbs[n], url.at(n - crumbs.length) ?? '');
    const usual = n === 1 ? derived.topicFolder : derived.groupFolders[n - 2];
    dir = path.join(dir, findExisting(dir, [usual, crumbs[n], name]) ?? newFileNameFor(name));
  }

  return dir;
}

/** The page name for a menu link, taken from its URL with the menu's capitals */
export const pageNameFor = (leaf: NavLeaf) =>
  readableName(leaf.crumbs.at(-1)!, leaf.urlPath.split('/').at(-1)!);

/** The page file for a menu link: the one that exists, or where a new one belongs */
export function pageFileFor(leaf: NavLeaf, folderOf: FolderOf): string {
  const dir = folderFor(leaf, folderOf);
  const label = leaf.crumbs.at(-1)!;
  const name = pageNameFor(leaf);

  // componentNameFor drops "(...)", so "Console Access (Telnet)" finds "ConsoleAccess"
  const match = findExisting(dir, [label, componentNameFor(label), name], '.tsx');
  return path.join(dir, match ?? `${newFileNameFor(name)}.tsx`);
}

/** Details for every menu link, with the page file it really uses */
export function locateLinks(leaves: NavLeaf[], routes: Map<string, IndexedRoute>) {
  const folderOf = learnFolders(leaves, routes);
  return leaves.map((leaf) => ({ ...derive(leaf), leaf, pageFsPath: pageFileFor(leaf, folderOf) }));
}