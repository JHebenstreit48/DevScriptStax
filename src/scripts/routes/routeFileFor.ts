import path from 'node:path';

import { routesRoot, type IndexedRoute } from '@/scripts/shared/index/routeIndex';
import type { locateLinks } from '@/scripts/pages/pageFile';
import { findExisting, pagesRoot } from '@/scripts/pages/pageFolders';

type Links = ReturnType<typeof locateLinks>;
type Link = Links[number];

const groupOf = (link: Link) => link.leaf.crumbs.slice(0, -1).join(' > ');

/** Find a folder, or use the capitals of a file with the same name beside it */
function folderName(dir: string, name: string): string {
  const folder = findExisting(dir, [name]);
  const file = findExisting(dir, [name], '.ts') ?? findExisting(dir, [name], '.tsx');
  return folder ?? (file ? path.parse(file).name : name);
}

/** Without other routes to go by, route files are nested the same way as the pages */
function sameNestingAsPage(pageFile: string): string {
  const folders = path.relative(pagesRoot, path.dirname(pageFile)).split(path.sep);
  const group = folders.pop()!;

  let dir = path.join(routesRoot, 'individual', 'modularized');
  for (const name of folders) dir = path.join(dir, folderName(dir, name));

  return path.join(dir, findExisting(dir, [group], '.tsx') ?? `${group}.tsx`);
}

/** Find the route file for a page. Pages in the same menu group share one file. */
export function makeRouteFileFinder(links: Links, routes: Map<string, IndexedRoute>) {
  const used = new Map<string, string>();

  for (const link of links) {
    const route = routes.get(link.urlPath);
    if (route && !used.has(groupOf(link))) used.set(groupOf(link), route.routeFile);
  }

  return (link: Link) => used.get(groupOf(link)) ?? sameNestingAsPage(link.pageFsPath);
}