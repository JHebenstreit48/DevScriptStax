import path from 'node:path';

import { readText } from '@/scripts/shared/utils/fs';
import { readRouteFile } from '@/scripts/shared/index/routeFile';
import { allRouteFiles, connectedFiles, routesRoot } from '@/scripts/shared/index/routeIndex';
import { loose } from '@/scripts/pages/pageFolders';
import { baseName, switchedOffName, switchedOffPaths } from '@/scripts/routes/combiner';
import * as folders from '@/scripts/routes/routeFolders';

const { modularized, topicRoutes, tabRoutes, tabs, findFile, isInside } = folders;

const sameFolder = (a: string, b: string) => {
  const parts = (p: string) => p.split(/[\\/]/).map(loose).join('/');
  return parts(a) === parts(b);
};

/** Work out which file should import each route file, on the way up to index.tsx */
export function makeParentFinder() {
  const connected = connectedFiles();
  const files = [...connected, ...allRouteFiles().filter((f) => !connected.has(f))];
  const chosen = new Map<string, string>();

  /** A file that already imports something from this folder */
  const importsFrom = (folder: string) =>
    [...connected].find((file) =>
      readRouteFile(file).imports.some(
        (f) => (isInside(f, modularized) || isInside(f, topicRoutes)) && folders.folderOf(f) === folder
      )
    );

  /** A file named after this folder. Ones the site already uses go first. */
  const namedAfter = (folder: string) => {
    const spots = [folders.inTopicRoutes(folder), path.join(modularized, folder)];
    const found = spots.flatMap((s) => findFile(path.dirname(s), path.basename(s)) ?? []);
    return found.find((f) => connected.has(f)) ?? found[0];
  };

  /** A path that is written in a commented-out import, but does not exist yet */
  const switchedOffFor = (folder: string) =>
    files
      .flatMap((f) => switchedOffPaths(readText(f)))
      .map((p) => path.join(routesRoot, p))
      .find((f) => [path.join(modularized, folder), folders.inTopicRoutes(folder)].some((s) => sameFolder(f, s)));

  const newFile = (folder: string, child: string) => {
    const isLevel = /^(basics|intermediate|advanced)$/i.test(baseName(child));
    const isTopic = isLevel || isInside(child, topicRoutes) || tabs.includes(path.dirname(folder));
    if (!isTopic) return path.join(modularized, `${folder}.ts`);

    const spot = folders.inTopicRoutes(folder);
    return path.join(path.dirname(spot), `${folders.camelName(path.basename(spot))}.ts`);
  };

  return (file: string): string | null => {
    // Tab files are imported by index.tsx, which is only changed by hand
    if (isInside(file, tabRoutes)) return null;

    const off = files.find((f) => switchedOffName(readText(f), file));
    if (off) return off;

    const folder = folders.folderOf(file);
    const key = folder.toLowerCase();
    const parent =
      chosen.get(key) ??
      importsFrom(folder) ??
      (tabs.includes(folder) ? folders.tabFile(folder) : undefined) ??
      namedAfter(folder) ??
      `${switchedOffFor(folder) ?? newFile(folder, file).replace(/\.ts$/, '')}.ts`;

    if (!isInside(parent, routesRoot)) throw new Error(`Could not find a place for ${file}`);
    chosen.set(key, parent);
    return parent;
  };
}