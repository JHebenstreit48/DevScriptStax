import path from 'node:path';

import pages from '@/domain/navigation/mainTabs';
import type { Subpage } from '@/types/navigation';

import { readText } from '@/scripts/shared/utils/fs';
import { inScope } from '@/scripts/shared/utils/scope';
import { flattenNav } from '@/scripts/shared/model/flattenNav';
import { checkLinks, type LinkStatus } from '@/scripts/shared/model/linkStatus';
import { allRouteFiles, buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { locateLinks } from '@/scripts/pages/pageFile';
import { makeChainFinder, relRoute } from '@/scripts/shared/index/routeChain';

export type RouteCheck = {
  links: LinkStatus[];
  chains: Map<string, number>; // full path up to index.tsx -> how many files use it
  breaks: Map<string, number>; // what is wrong -> how many route files it affects
  mixed: string[]; // route files holding more than one menu group
  empty: string[]; // route files with nothing in them
};

const count = (map: Map<string, number>, key: string) => map.set(key, (map.get(key) ?? 0) + 1);

function emptyFiles(within?: string): string[] {
  return allRouteFiles()
    .filter((f) => !readText(f).trim())
    .map(relRoute)
    .filter((f) => inScope(f.replace(/^individual\/(modularized|FullRoutes)\//, ''), within));
}

/** Check every menu link in scope, then follow its route file up to index.tsx */
export function checkRoutes(within?: string): RouteCheck {
  const routes = buildRouteIndex();
  const all = locateLinks(flattenNav(pages as unknown as Subpage[]), routes);

  // Which menu group each link in scope belongs to
  const groupOf = new Map(
    all
      .filter((d) => inScope(d.markdownFilePath, within))
      .map((d) => [d.urlPath, path.posix.dirname(d.markdownFilePath)])
  );

  const links = checkLinks(all, routes).filter((l) => groupOf.has(l.urlPath));

  const groupsInFile = new Map<string, Set<string>>();
  for (const { routeFile, urlPath } of links) {
    if (!routeFile) continue;
    const groups = groupsInFile.get(routeFile) ?? new Set<string>();
    groupsInFile.set(routeFile, groups.add(groupOf.get(urlPath)!));
  }

  const chainFor = makeChainFinder();
  const chains = new Map<string, number>();
  const breaks = new Map<string, number>();

  for (const file of groupsInFile.keys()) {
    const { steps, problem } = chainFor(file);
    if (problem) count(breaks, problem);
    else count(chains, steps.slice(1).join('\n        > '));
  }

  const mixed = [...groupsInFile].filter(([, g]) => g.size > 1).map(([f]) => relRoute(f));
  return { links, chains, breaks, mixed, empty: emptyFiles(within) };
}