import { relRoute } from '@/scripts/shared/index/routeChain';
import type { AddressFix } from '@/scripts/routes/fixAddresses';
import type { PlannedRoute } from '@/scripts/routes/createRoutes';
import type { Connection } from '@/scripts/routes/connectRoutes';

/** Show what gen:routes will change, grouped by file */
export function printPlan(fixes: AddressFix[], newRoutes: PlannedRoute[], connections: Connection[]) {
  let lastFile = '';
  const heading = (file: string, note = '') => {
    if (file !== lastFile) console.log(`\n${relRoute(file)}${note}`);
    lastFile = file;
  };

  if (fixes.length) console.log('\nUPDATE ADDRESSES');
  for (const { from, to, routeFile } of fixes) {
    heading(routeFile);
    console.log(`  ~ ${from}\n    to ${to}`);
  }

  if (newRoutes.length) console.log('\nCREATE ROUTES');
  for (const { action, urlPath, routeFile } of newRoutes) {
    heading(routeFile, `  (${action})`);
    console.log(`  + ${urlPath}`);
  }

  if (connections.length) console.log('\nCONNECT ROUTE FILES');
  for (const { file, isNew, children } of connections) {
    heading(file, isNew ? '  (new)' : '');
    for (const child of children) {
      const note = child.switchedOn ? '  (was commented out)' : '';
      console.log(`  + imports ${relRoute(child.file)}${note}`);
    }
  }

  console.log(`\nAddresses to update: ${fixes.length}`);
  console.log(`Routes to create: ${newRoutes.length}`);
  console.log(`Files to connect: ${connections.length}`);
}