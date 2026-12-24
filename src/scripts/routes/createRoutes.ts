import fs from 'node:fs';
import path from 'node:path';

import { exists, readText, writeText } from '@/scripts/shared/utils/fs';
import { componentNameFor } from '@/scripts/shared/utils/naming';
import { buildRouteIndex, type IndexedRoute } from '@/scripts/shared/index/routeIndex';
import type { locateLinks } from '@/scripts/pages/pageFile';
import { pagesRoot } from '@/scripts/pages/pageFolders';
import { addRoute, pageNameIn, renderRouteFile, type NewRoute } from '@/scripts/routes/renderRoute';
import { makeRouteFileFinder } from '@/scripts/routes/routeFileFor';

type Links = ReturnType<typeof locateLinks>;

export type PlannedRoute = NewRoute & {
  routeFile: string;
  pageFile: string;
  action: 'new file' | 'fill file' | 'add';
};

const isEmpty = (file: string) => !readText(file).trim();

/** Plan a route for each finished page that does not have one */
export function planRoutes(
  allLinks: Links,
  routes: Map<string, IndexedRoute>,
  needed: Set<string>
): PlannedRoute[] {
  const routeFileFor = makeRouteFileFinder(allLinks, routes);

  return allLinks
    .filter((link) => needed.has(link.urlPath))
    .map((link) => {
      const pageFile = link.pageFsPath;
      const routeFile = routeFileFor(link);
      const page = path.relative(pagesRoot, pageFile).replace(/\\/g, '/').replace(/\.tsx$/, '');

      return {
        urlPath: link.urlPath,
        importPath: `@/pages/mainTabs/${page}`,
        pageName: pageNameIn(pageFile, componentNameFor(path.basename(page))),
        routeFile,
        pageFile,
        action: !exists(routeFile) ? 'new file' : isEmpty(routeFile) ? 'fill file' : 'add',
      };
    });
}

/** Create the routes. Undoes everything if any of them do not open their page. */
export function applyRoutes(planned: PlannedRoute[]) {
  const before = new Map<string, string | null>();

  for (const file of new Set(planned.map((p) => p.routeFile))) {
    const mine = planned.filter((p) => p.routeFile === file);
    const group = componentNameFor(path.parse(file).name);
    const old = exists(file) ? readText(file) : null;
    before.set(file, old);

    // Only a missing or empty file is written from scratch
    if (!old?.trim()) writeText(file, renderRouteFile(group, mine));
    else writeText(file, mine.reduce((text, route) => addRoute(text, route, group), old));
  }

  const routes = buildRouteIndex();
  const broken = planned.filter((p) => routes.get(p.urlPath)?.pageFile !== p.pageFile);
  if (!broken.length) return;

  for (const [file, text] of before) {
    if (text === null) fs.unlinkSync(file);
    else writeText(file, text);
  }
  const list = broken.map((p) => p.urlPath).join('\n');
  throw new Error(`New routes were undone. These did not work:\n${list}`);
}