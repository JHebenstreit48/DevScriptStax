import { execSync } from 'node:child_process';
import fs from 'node:fs';

import { writeText } from '@/scripts/shared/utils/fs';
import type { PlannedFile } from '@/scripts/navigation/planSplit';

const PRINT_MENU = 'npx tsx -r tsconfig-paths/register src/scripts/navigation/print-menu.ts';

/** Load the full menu in a fresh process, so it reads what is on disk now */
function currentMenu(): string {
  return execSync(PRINT_MENU, { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });
}

const isIdentical = (before: string, after: string) => before === after;

/**
 * Write the files, then check that the menu is what it should be: the same as before,
 * unless told to compare it another way. If not, put every file back.
 */
export function applyPlan(files: PlannedFile[], isCorrect = isIdentical): boolean {
  const before = currentMenu();
  const backups = files.map(({ file }) => ({
    file,
    text: fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null,
  }));

  const undo = () => {
    for (const { file, text } of backups) {
      if (text === null) fs.rmSync(file, { force: true });
      else fs.writeFileSync(file, text, 'utf8');
    }
  };

  try {
    for (const { file, content } of files) writeText(file, content);
    if (isCorrect(before, currentMenu())) return true;
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
  }

  undo();
  return false;
}