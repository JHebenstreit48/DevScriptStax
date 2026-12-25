import fs from 'node:fs';
import path from 'node:path';

import { readRouteFile } from '@/scripts/shared/index/routeFile';

export type IndexedRoute = {
  urlPath: string;
  routeFile: string;
  pageFile: string | null;
  connected: boolean; // true if index.tsx reaches this file
};

export const routesRoot = path.join(process.cwd(), 'src', 'routes');

export function allRouteFiles(dir = routesRoot): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e: fs.Dirent) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return allRouteFiles(full);
    return /\.tsx?$/.test(e.name) ? [full] : [];
  });
}

/** Follow the imports down from routes/index.tsx, the same way the site does */
export function connectedFiles(): Set<string> {
  const seen = new Set<string>();
  const queue = [path.join(routesRoot, 'index.tsx')];

  while (queue.length) {
    const file = queue.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);

    const { imports } = readRouteFile(file);
    queue.push(...imports.filter((f) => f.startsWith(routesRoot + path.sep)));
  }

  return seen;
}

/** Every route in the project, looked up by its URL */
export function buildRouteIndex(): Map<string, IndexedRoute> {
  const connected = connectedFiles();
  const index = new Map<string, IndexedRoute>();

  for (const routeFile of allRouteFiles()) {
    for (const link of readRouteFile(routeFile).links) {
      const route = { ...link, routeFile, connected: connected.has(routeFile) };

      // A connected route wins over one that is switched off
      if (route.connected || !index.has(link.urlPath)) index.set(link.urlPath, route);
    }
  }

  return index;
}