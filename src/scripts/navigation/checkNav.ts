import { isEmptyMenu } from '@/scripts/navigation/fillEmpty';
import { inlineGroups, readNavFile } from '@/scripts/navigation/navFile';
import { allNavFiles, relNav, scopePath } from '@/scripts/navigation/navPaths';
import { inScope } from '@/scripts/shared/utils/scope';

export type NavCheck = {
  split: string[]; // finished: every group has its own file
  partly: string[]; // some groups moved out, some still inside
  notSplit: string[]; // every group is still inside
  unfinished: string[]; // empty, or has no links in it yet
  unused: string[]; // nothing imports it, so it is not in the menu
};

/** Sort the menu files in scope by how far along they are */
export async function checkNav(within?: string): Promise<NavCheck> {
  const result: NavCheck = { split: [], partly: [], notSplit: [], unfinished: [], unused: [] };
  const importedFiles = new Set<string>();
  const all = allNavFiles();

  for (const file of all) {
    const nav = await readNavFile(file);
    nav?.imported.forEach((i) => importedFiles.add(i.file));
    if (!inScope(scopePath(file), within)) continue;

    if (!nav || isEmptyMenu(nav)) {
      result.unfinished.push(relNav(file));
      continue;
    }

    const inline = inlineGroups(nav).map((g) => g.name);
    if (!inline.length) result.split.push(relNav(file));
    else {
      const line = `${relNav(file)}  (still inside: ${inline.join(', ')})`;
      (nav.imported.length ? result.partly : result.notSplit).push(line);
    }
  }

  // The main tabs are imported by mainTabs.ts, so they are never "unused"
  result.unused = all
    .filter((f) => inScope(scopePath(f), within) && !importedFiles.has(f))
    .map(relNav)
    .filter((f) => !f.startsWith('combined/') && !result.unfinished.includes(f));

  return result;
}