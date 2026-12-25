import { parseArgs } from '@/scripts/shared/args';
import { inScope } from '@/scripts/shared/utils/scope';
import { inlineGroups, readNavFile, type NavFile } from '@/scripts/navigation/navFile';
import { allNavFiles, relNav, scopePath } from '@/scripts/navigation/navPaths';
import { planSplit, type PlannedFile } from '@/scripts/navigation/planSplit';
import { isEmptyMenu, onlyFilledIn, planFill } from '@/scripts/navigation/fillEmpty';
import { applyPlan } from '@/scripts/navigation/applyPlan';

/** Split menu files that still have groups written inside them */
function planSplits(navs: NavFile[], skipped: string[]): PlannedFile[] {
  return navs.flatMap((nav) => {
    if (!inlineGroups(nav).length) return [];
    try {
      if (nav.hasComments) throw new Error('has comments that would be lost');
      return planSplit(nav);
    } catch (error) {
      skipped.push(`${relNav(nav.file)} (${(error as Error).message})`);
      return [];
    }
  });
}

async function main() {
  const { within, dryRun } = parseArgs(process.argv.slice(2));

  const all: NavFile[] = [];
  for (const file of allNavFiles()) {
    const nav = await readNavFile(file);
    if (nav) all.push(nav);
  }
  const navs = all.filter((n) => inScope(scopePath(n.file), within));

  const skipped: string[] = [];
  const splits = planSplits(navs, skipped);

  const used = new Set(all.flatMap((n) => n.imported.map((i) => i.file)));
  const finished = new Set(all.filter((n) => !isEmptyMenu(n)).map((n) => n.file));
  const empty = navs.filter(isEmptyMenu);
  const fills = empty.flatMap((n) => planFill(n, finished, used) ?? []);
  const waiting = empty.filter((n) => !fills.some((f) => f.file === n.file));

  for (const p of splits) console.log(`${p.isNew ? '  + new   ' : '~ update  '} ${relNav(p.file)}`);
  for (const f of fills) console.log(`~ fill in  ${relNav(f.file)}`);

  if (skipped.length) console.log('\nSkipped, please check by hand:');
  for (const s of skipped) console.log(`  ! ${s}`);
  if (waiting.length) console.log('\nEmpty menus with nothing written for them yet:');
  for (const n of waiting) console.log(`  - ${relNav(n.file)}`);

  console.log(`\nMenu files to split: ${splits.filter((p) => navs.some((n) => n.file === p.file)).length}`);
  console.log(`New files: ${splits.filter((p) => p.isNew).length}`);
  console.log(`Empty menus to fill in: ${fills.length}`);

  if (dryRun) return console.log('\nPreview only. Nothing was changed.');
  if (!splits.length && !fills.length) return console.log('\nNothing needed to change.');

  const isCorrect =
    (!splits.length || applyPlan(splits)) && (!fills.length || applyPlan(fills, onlyFilledIn));
  if (isCorrect) return console.log('\nDone. Nothing that was already in the menu changed.');

  console.log('\nThe menu did not match, so those files were put back.');
  process.exitCode = 1;
}

main();