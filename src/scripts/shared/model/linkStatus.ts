import path from 'node:path';

import { exists, readText } from '@/scripts/shared/utils/fs';
import { config } from '@/scripts/shared/config';
import { pageAliases } from '@/scripts/pages/pageAliases';
import type { derive } from '@/scripts/shared/model/derive';
import type { IndexedRoute } from '@/scripts/shared/index/routeIndex';

export type Status = 'opens' | 'oldAddress' | 'notConnected' | 'noRoute' | 'noPage';

export type LinkStatus = {
  urlPath: string;
  sectionCrumb: string;
  topicCrumb: string;
  status: Status;
  detail: string;
  routeFile: string | null;
};

type Derived = ReturnType<typeof derive>;

const rel = (file: string) => path.relative(process.cwd(), file).replace(/\\/g, '/');

/** Ignore capitals, "And", and ".tsx" so small naming differences still match */
const looseKey = (file: string) =>
  rel(file).replace(/And(?=[A-Z])/g, '').replace(/\.tsx$/, '').toLowerCase();

const hasCode = (file: string) => exists(file) && readText(file).trim().length > 0;

/** Work out what happens when someone clicks each menu link */
export function checkLinks(links: Derived[], routes: Map<string, IndexedRoute>): LinkStatus[] {
  const menuUrls = new Set(links.map((l) => l.urlPath));
  const oldRoutes = new Map<string, IndexedRoute>();

  for (const r of routes.values()) {
    if (r.pageFile && !menuUrls.has(r.urlPath)) oldRoutes.set(looseKey(r.pageFile), r);
  }

  return links.map((link) => {
    const { urlPath, sectionCrumb, topicCrumb } = link;
    const alias = pageAliases[urlPath];
    const pageFsPath = alias ? path.join(process.cwd(), config.pagesRoot, alias) : link.pageFsPath;

    const route = routes.get(urlPath);
    const old = route ? undefined : oldRoutes.get(looseKey(pageFsPath));
    const routeFile = (route ?? old)?.routeFile ?? null;

    const result = (status: Status, detail: string): LinkStatus => ({
      urlPath, sectionCrumb, topicCrumb, status, detail, routeFile,
    });

    if (route) {
      if (!route.pageFile || !hasCode(route.pageFile)) return result('noPage', rel(route.routeFile));
      return result(route.connected ? 'opens' : 'notConnected', rel(route.routeFile));
    }

    if (old) return result('oldAddress', `${old.urlPath} in ${rel(old.routeFile)}`);

    if (hasCode(pageFsPath)) return result('noRoute', rel(pageFsPath));
    return result('noPage', rel(pageFsPath));
  });
}