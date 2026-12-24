import { readText, writeText } from '@/scripts/shared/utils/fs';
import { buildRouteIndex, type IndexedRoute } from '@/scripts/shared/index/routeIndex';
import type { LinkStatus } from '@/scripts/shared/model/linkStatus';

export type AddressFix = { from: string; to: string; routeFile: string; pageFile: string | null };

/** Find routes that open the right page, but at an address the menu no longer uses */
export function planAddressFixes(
  links: LinkStatus[],
  routes: Map<string, IndexedRoute>
): AddressFix[] {
  return links.flatMap(({ status, urlPath, detail, routeFile }) => {
    if (status !== 'oldAddress' || !routeFile) return [];

    // The detail starts with the old address
    const from = detail.split(' ')[0];
    return [{ from, to: urlPath, routeFile, pageFile: routes.get(from)?.pageFile ?? null }];
  });
}

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Change only the address inside path: '...', and keep everything else in the file */
function replaceAddress(text: string, { from, to }: AddressFix): string {
  const address = escaped(from.replace(/^\//, ''));
  const route = new RegExp(`(path:\\s*)(['"])(/?)${address}/?\\2`, 'g');
  return text.replace(route, (_match, start, quote, slash) => {
    return `${start}${quote}${slash}${to.replace(/^\//, '')}${quote}`;
  });
}

/** Update the addresses. Undoes everything if a page would stop opening. */
export function applyAddressFixes(fixes: AddressFix[]) {
  const before = new Map<string, string>();

  for (const fix of fixes) {
    const text = readText(fix.routeFile);
    if (!before.has(fix.routeFile)) before.set(fix.routeFile, text);
    writeText(fix.routeFile, replaceAddress(text, fix));
  }

  const routes = buildRouteIndex();
  const broken = fixes.filter((f) => routes.get(f.to)?.pageFile !== f.pageFile);
  if (!broken.length) return;

  for (const [file, text] of before) writeText(file, text);
  const list = broken.map((f) => f.to).join('\n');
  throw new Error(`Nothing was changed. These addresses did not work:\n${list}`);
}