import { parseArgs } from '@/scripts/shared/args';
import { checkNav } from '@/scripts/navigation/checkNav';
import { checkPages } from '@/scripts/pages/checkPages';
import { checkRoutes } from '@/scripts/routes/checkRoutes';
import type { Status } from '@/scripts/shared/model/linkStatus';

const MAX_LINES = 15;

const PROBLEMS: Array<[Status, string]> = [
  ['oldAddress', 'Route uses an old address'],
  ['notConnected', 'Route exists but is not connected'],
  ['noRoute', 'Page exists, no route'],
  ['noPage', 'No page found'],
];

function list(title: string, lines: string[]) {
  if (!lines.length) return;
  console.log(`\n  ${title} (${lines.length})`);
  for (const line of lines.slice(0, MAX_LINES)) console.log(`    - ${line}`);

  const more = lines.length - MAX_LINES;
  if (more > 0) console.log(`    ...and ${more} more. Check a smaller part to see them all.`);
}

async function printNav(within?: string) {
  const nav = await checkNav(within);
  const total = [nav.split, nav.partly, nav.notSplit, nav.unfinished].flat().length;

  console.log('\nNAVIGATION');
  if (!total) return console.log('  No menu file with that name. It may still be inside its parent.');

  console.log(`  ${nav.split.length} of ${total} menu files are fully split`);
  list('Partly split', nav.partly);
  list('Not split yet', nav.notSplit);
  list('Empty or unfinished', nav.unfinished);
  list('Not in the menu yet (nothing imports it)', nav.unused);
}

function printPages(within?: string) {
  const { total, empty, noRoute } = checkPages(within);

  console.log('\nPAGES');
  console.log(`  ${total} page files`);
  list('Empty', empty);
  list('No route opens these yet', noRoute);
}

function printRoutes({ links, chains, breaks, mixed, empty }: ReturnType<typeof checkRoutes>) {
  const open = links.filter((l) => l.status === 'opens').length;

  console.log('\nROUTES');
  console.log(`  ${open} of ${links.length} links open a page`);

  for (const [status, title] of PROBLEMS) {
    list(title, links.filter((l) => l.status === status).map((l) => l.urlPath));
  }

  list('Empty route files', empty);
  list('Route files that mix more than one group', mixed);
  list(
    'Where the path to index.tsx breaks',
    [...breaks].map(([why, files]) => `${why} (affects ${files} route file${files > 1 ? 's' : ''})`)
  );
  list(
    'Complete paths to index.tsx',
    [...chains].map(([steps, files]) => `${files} route file${files > 1 ? 's' : ''}\n        > ${steps}`)
  );
}

/** Say plainly whether anything is left to do */
function printResult(links: ReturnType<typeof checkRoutes>['links']) {
  const left = links.filter((l) => l.status !== 'opens').length;
  if (left) console.log(`\nNOT FINISHED: ${left} menu links do not open a page yet.`);
  else console.log('\nFINISHED: every menu link opens a page.');
}

async function main() {
  const { within } = parseArgs(process.argv.slice(2));
  console.log(`Checking: ${within ?? 'everything'}  (read only, nothing is changed)`);

  const routes = checkRoutes(within);
  if (!routes.links.length) return console.log('\nNothing matches that. Check the spelling.');

  await printNav(within);
  printPages(within);
  printRoutes(routes);
  printResult(routes.links);
}

main();