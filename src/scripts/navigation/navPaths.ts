import fs from 'node:fs';
import path from 'node:path';

import type { Subpage } from '@/types/navigation';
import { config } from '@/scripts/shared/config';
import { sectionFolderName } from '@/scripts/shared/utils/naming';

const navigation = path.join(process.cwd(), 'src/navigation');

// The menu is built in three levels, and each one imports from the next
const combined = path.join(navigation, 'combined/topics'); // main tabs
const topics = path.join(navigation, config.folders.navTopics); // topics
const modularized = path.join(navigation, 'individual/modularized'); // everything inside

const slashes = (p: string) => p.replace(/\\/g, '/');
const isInside = (file: string, root: string) => file.startsWith(root + path.sep);
const withoutExt = (file: string) => file.replace(/\.ts$/, '');

/** Short name for printing: "Topics/VoIP/Tools.ts" */
export const relNav = (file: string) =>
  slashes(path.relative(navigation, file)).replace(/^individual\//, '');

function filesIn(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e: fs.Dirent) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return filesIn(full);
    return e.name.endsWith('.ts') ? [full] : [];
  });
}

/** Every menu file, from the main tabs down to the smallest group */
export const allNavFiles = () => [combined, topics, modularized].flatMap(filesIn);

/** The path that --within is compared to: "VoIP/Tools.ts" */
export function scopePath(file: string): string {
  if (isInside(file, combined)) {
    const tab = withoutExt(path.basename(file)).toLowerCase();
    const folders = Object.values(config.sectionNameMap);
    return folders.find((f) => f.toLowerCase().startsWith(tab)) ?? tab;
  }
  return slashes(path.relative(isInside(file, topics) ? topics : modularized, file));
}

/** Join folders, but use the capitals of any folder that already exists */
function existingFolder(root: string, parts: string[]): string {
  return parts.reduce((dir, part) => {
    const names: string[] = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
    const match = names.find((n) => n.toLowerCase() === part.toLowerCase());
    return path.join(dir, match ?? part);
  }, root);
}

/** Where the groups inside a menu file belong, one level down from it */
export function childFolder(file: string, menu: Subpage): string {
  if (isInside(file, combined)) {
    return existingFolder(topics, sectionFolderName(menu.name).split('/'));
  }
  if (isInside(file, topics)) {
    const parts = slashes(path.relative(topics, withoutExt(file))).split('/');
    return existingFolder(modularized, parts);
  }
  return withoutExt(file);
}