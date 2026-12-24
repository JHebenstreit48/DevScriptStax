import { parseArgs } from '@/scripts/shared/args';
import { inScope } from '@/scripts/shared/utils/scope';
import { inlineGroups, readNavFile } from '@/scripts/navigation/navFile';
import { allNavFiles, relNav, scopePath } from '@/scripts/navigation/navPaths';
import { planSplit, type PlannedFile } from '@/scripts/navigation/planSplit';
import { applyPlan } from '@/scripts/navigation/applyPlan';

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const planned: PlannedFile[] = [];
  const skipped: string[] = [];
  let toSplit = 0;

  for (const file of allNavFiles().filter((f) => inScope(scopePath(f), args.within))) {
    const nav = await readNavFile(file);
    if (!nav || !inlineGroups(nav).length) continue;

    if (nav.hasComments) {
      skipped.push(`${relNav(file)} (has comments that would be lost)`);
      continue;
    }

    try {
      planned.push(...planSplit(nav));
      toSplit++;
    } catch (error) {
      skipped.push(`${relNav(file)} (${(error as Error).message})`);
    }
  }

  for (const p of planned) console.log(`${p.isNew ? '  + new   ' : '~ update  '} ${relNav(p.file)}`);
  if (skipped.length) console.log('\nSkipped, please check by hand:');
  for (const s of skipped) console.log(`  ! ${s}`);

  const created = planned.filter((p) => p.isNew).length;
  console.log(`\nMenu files to split: ${toSplit}`);
  console.log(`New files: ${created}`);

  if (args.dryRun) return console.log('\nPreview only. Nothing was changed.');
  if (!planned.length) return console.log('\nNothing to split.');

  if (applyPlan(planned)) console.log('\nDone. The menu is identical to before.');
  else {
    console.log('\nThe menu did not match, so every file was put back.');
    process.exitCode = 1;
  }
}

main();