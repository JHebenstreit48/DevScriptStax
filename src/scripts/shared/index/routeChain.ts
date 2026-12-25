import fs from 'node:fs';
import path from 'node:path';

import { readRouteFile, resolveImport } from '@/scripts/shared/index/routeFile';
import { allRouteFiles, connectedFiles, routesRoot } from '@/scripts/shared/index/routeIndex';

export type RouteChain = { steps: string[]; problem: string | null };

const indexFile = path.join(routesRoot, 'index.tsx');

export const relRoute = (file: string) => path.relative(routesRoot, file).replace(/\\/g, '/');

function commentedImports(file: string): string[] {
  const text = fs.readFileSync(file, 'utf8');
  const found = [...text.matchAll(/^\s*\/\/\s*import\s+\w+\s+from\s+['"]([^'"]+)['"]/gm)];
  return found.map((m) => resolveImport(m[1])).filter((f): f is string => !!f);
}

/** For each route file, remember which file imports it */
function parentsBy(files: string[], getImports: (file: string) => string[]) {
  const parents = new Map<string, string>();
  for (const file of files) {
    for (const child of getImports(file)) if (!parents.has(child)) parents.set(child, file);
  }
  return parents;
}

/** Explain why nothing imports this file */
function whyItStops(file: string, commented: Map<string, string>): string {
  const off = commented.get(file);
  if (off) return `Commented out in ${relRoute(off)}: ${relRoute(file)}`;

  const isLevel = /^(basics|advanced)\.tsx?$/i.test(path.basename(file));
  if (isLevel) return `Not added to FullRoutes or Sections: ${relRoute(file)}`;

  const folder = path.dirname(file);
  const combiner = [`${folder}.ts`, `${folder}.tsx`].find((f) => fs.existsSync(f));
  if (combiner) return `Not imported in ${relRoute(combiner)}: ${relRoute(file)}`;
  return `Missing file: ${relRoute(folder)}.ts`;
}

/** Follow a route file up to index.tsx, and say where it stops if it does not get there */
export function makeChainFinder() {
  // Connected files go first, so a working path is chosen over a leftover one
  const connected = connectedFiles();
  const files = [...connected, ...allRouteFiles().filter((f) => !connected.has(f))];

  const parents = parentsBy(files, (f) => readRouteFile(f).imports);
  const commented = parentsBy(files, commentedImports);

  return (file: string): RouteChain => {
    const steps = [file];

    while (steps.at(-1) !== indexFile) {
      const current = steps.at(-1)!;
      const parent = parents.get(current);
      if (!parent || steps.includes(parent)) {
        return { steps: steps.map(relRoute), problem: whyItStops(current, commented) };
      }
      steps.push(parent);
    }

    return { steps: steps.map(relRoute), problem: null };
  };
}