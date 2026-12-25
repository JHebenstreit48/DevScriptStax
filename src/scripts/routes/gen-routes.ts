import pages from '@/domain/navigation/mainTabs';
import type { Subpage } from '@/types/navigation';

import { parseArgs } from '@/scripts/shared/args';
import { inScope } from '@/scripts/shared/utils/scope';
import { flattenNav } from '@/scripts/shared/model/flattenNav';
import { checkLinks } from '@/scripts/shared/model/linkStatus';
import { buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { locateLinks } from '@/scripts/pages/pageFile';
import { applyAddressFixes, planAddressFixes } from '@/scripts/routes/fixAddresses';
import { applyRoutes, planRoutes } from '@/scripts/routes/createRoutes';
import { applyConnections, planConnections } from '@/scripts/routes/connectRoutes';
import { printPlan } from '@/scripts/routes/printPlan';

function main() {
  const { within, dryRun } = parseArgs(process.argv.slice(2));

  const routes = buildRouteIndex();
  const allLinks = locateLinks(flattenNav(pages as unknown as Subpage[]), routes);

  const wanted = new Set(
    allLinks.filter((l) => inScope(l.markdownFilePath, within)).map((l) => l.urlPath)
  );
  const links = checkLinks(allLinks, routes).filter((l) => wanted.has(l.urlPath));

  const noRoute = new Set(links.filter((l) => l.status === 'noRoute').map((l) => l.urlPath));

  const fixes = planAddressFixes(links, routes);
  const newRoutes = planRoutes(allLinks, routes, noRoute);

  // Every route file these links need, including the ones about to be created
  const existing = links.flatMap((l) => (l.routeFile && l.status !== 'noPage' ? [l.routeFile] : []));
  const routeFiles = [...new Set([...existing, ...newRoutes.map((r) => r.routeFile)])];
  const connections = planConnections(routeFiles);

  printPlan(fixes, newRoutes, connections);
  if (dryRun) return console.log('\nPreview only. Nothing was changed.');

  applyAddressFixes(fixes);
  applyRoutes(newRoutes);

  // Plan these again, because the steps above may have changed the same files
  applyConnections(planConnections(routeFiles), routeFiles);

  const changes = fixes.length + newRoutes.length + connections.length;
  console.log(changes ? '\nDone.' : '\nNothing needed to change.');
}

main();