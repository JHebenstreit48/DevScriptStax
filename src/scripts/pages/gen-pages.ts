import path from 'node:path';

import pages from '@/domain/navigation/mainTabs';
import type { Subpage } from '@/types/navigation';

import { parseArgs } from '@/scripts/shared/args';
import { writeText } from '@/scripts/shared/utils/fs';
import { inScope } from '@/scripts/shared/utils/scope';
import { flattenNav } from '@/scripts/shared/model/flattenNav';
import { checkLinks } from '@/scripts/shared/model/linkStatus';
import { buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { loadNotes } from '@/scripts/pages/notesList';
import { locateLinks } from '@/scripts/pages/pageFile';
import { pagesRoot } from '@/scripts/pages/pageFolders';
import { planPage, type PlannedPage } from '@/scripts/pages/planPages';
import { applyMoves, planMoves } from '@/scripts/pages/movePages';
import { findEmptyFolders, removeEmptyFolders } from '@/scripts/pages/emptyFolders';

const rel = (file: string) => path.relative(pagesRoot, file).replace(/\\/g, '/');

async function main() {
  const { within, dryRun } = parseArgs(process.argv.slice(2));

  const routes = buildRouteIndex();
  const allLinks = locateLinks(flattenNav(pages as unknown as Subpage[]), routes);
  const notes = await loadNotes();

  // --within can use the menu's names or the real folder names
  const links = allLinks.filter(
    (l) => inScope(l.markdownFilePath, within) || inScope(rel(l.pageFsPath), within)
  );

  const missing = new Set(
    checkLinks(allLinks, routes)
      .filter((l) => l.status === 'noPage')
      .map((l) => l.urlPath)
  );

  const planned: PlannedPage[] = [];
  const waiting: string[] = [];

  for (const { leaf, pageFsPath } of links) {
    const page = missing.has(leaf.urlPath) ? planPage(leaf, pageFsPath, notes) : null;
    if (!page) continue;

    // Glossary stays simple: no page until its note is written
    const isGlossary = leaf.crumbs[0].startsWith('Glossary');
    if (isGlossary && !page.hasNote) waiting.push(leaf.urlPath);
    else planned.push(page);
  }

  const moves = planMoves(links, routes);
  const emptyFolders = findEmptyFolders({
    added: [...planned.map((p) => p.file), ...moves.map((m) => m.to)],
    removed: moves.map((m) => m.from),
  }).filter((dir) => inScope(rel(dir), within));

  for (const m of moves) console.log(`  > move   ${rel(m.from)}\n        to ${rel(m.to)}`);
  for (const p of planned) {
    const note = p.hasNote ? '  (note is written)' : '';
    console.log(`${p.isNew ? '  + new  ' : '  ~ fill '} ${rel(p.file)}${note}`);
  }
  for (const dir of emptyFolders) console.log(`  - empty folder ${rel(dir)}`);

  console.log(`\nPages to move: ${moves.length}`);
  console.log(`New pages: ${planned.filter((p) => p.isNew).length}`);
  console.log(`Empty pages to fill in: ${planned.filter((p) => !p.isNew).length}`);
  console.log(`Empty folders to remove: ${emptyFolders.length}`);
  if (waiting.length) console.log(`Glossary pages waiting for a note: ${waiting.length}`);

  if (dryRun) return console.log('\nPreview only. Nothing was changed.');

  applyMoves(moves);
  for (const { file, content } of planned) writeText(file, content);
  removeEmptyFolders(emptyFolders);

  const changes = moves.length + planned.length + emptyFolders.length;
  console.log(changes ? '\nDone.' : '\nNothing needed to change.');
}

main();