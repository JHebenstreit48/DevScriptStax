import pages from '@/domain/navigation/mainTabs';
import type { Subpage } from '@/types/navigation';

import { parseArgs, matchesFilter } from '@/scripts/shared/args';
import { flattenNav } from '@/scripts/shared/model/flattenNav';
import { derive } from '@/scripts/shared/model/derive';
import { buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { checkLinks, type LinkStatus, type Status } from '@/scripts/shared/model/linkStatus';

const LABELS: Record<Status, string> = {
  opens: 'Opens',
  oldAddress: 'Route uses an old address',
  notConnected: 'Route not connected',
  noRoute: 'Page exists, no route',
  noPage: 'No page yet',
};

const ORDER = Object.keys(LABELS) as Status[];

function printTotals(results: LinkStatus[]) {
  console.log(`\nMenu links checked: ${results.length}`);
  for (const status of ORDER) {
    const count = results.filter((r) => r.status === status).length;
    console.log(`  ${String(count).padStart(4)}  ${LABELS[status]}`);
  }
}

function printTopics(results: LinkStatus[]) {
  const topics = new Map<string, LinkStatus[]>();
  for (const r of results) {
    const key = `${r.sectionCrumb} > ${r.topicCrumb}`;
    topics.set(key, [...(topics.get(key) ?? []), r]);
  }

  console.log('\nLinks that open, by topic:');
  for (const [topic, links] of topics) {
    const open = links.filter((l) => l.status === 'opens').length;
    console.log(`  ${`${open}/${links.length}`.padStart(7)}  ${topic}`);
  }
}

function printProblems(results: LinkStatus[]) {
  for (const status of ORDER.filter((s) => s !== 'opens')) {
    const links = results.filter((r) => r.status === status);
    if (!links.length) continue;

    console.log(`\n${LABELS[status]} (${links.length})`);
    for (const l of links) console.log(`  ${l.urlPath}\n      ${l.detail}`);
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  const links = flattenNav(pages as unknown as Subpage[])
    .map((leaf) => derive(leaf))
    .filter((d) => matchesFilter({ tab: args.tab, topic: args.topic }, d));

  const results = checkLinks(links, buildRouteIndex());

  printTotals(results);
  printTopics(results);

  // The full list is long, so only show it when a tab or topic is chosen
  if (args.tab || args.topic) printProblems(results);
  else console.log('\nAdd --tab or --topic to list each problem link.');
}

main();