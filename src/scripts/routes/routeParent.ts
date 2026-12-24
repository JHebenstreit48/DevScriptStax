import path from 'node:path';

import { config } from '@/scripts/shared/config';
import { exists, readText } from '@/scripts/shared/utils/fs';
import { newFileNameFor } from '@/scripts/shared/utils/naming';
import { allRouteFiles, routesRoot } from '@/scripts/shared/index/routeIndex';
import { findExisting } from '@/scripts/pages/pageFolders';
import { baseName, switchedOffName } from '@/scripts/routes/combiner';

const modularized = path.join(routesRoot, 'individual', 'modularized');
const fullRoutes = path.join(routesRoot, config.folders.topicRoutes);
const sections = path.join(routesRoot, config.folders.tabRoutes);

const tabs = Object.values(config.sectionNameMap).map((tab) => path.normalize(tab));

/** Find a file with this name, whatever its capitals and ending are */
function findFile(dir: string, name: string): string | undefined {
  const match = findExisting(dir, [name], '.ts') ?? findExisting(dir, [name], '.tsx');
  return match && path.join(dir, match);
}

/** Find the file that has this one commented out */
export function switchedOffIn(file: string): string | undefined {
  return allRouteFiles().find((f) => exists(f) && switchedOffName(readText(f), file));
}

/** The file for a whole topic, such as FullRoutes/VoIP/Foundations.ts */
function topicFile(folder: string): string {
  const dir = path.join(fullRoutes, path.dirname(folder));
  const name = path.basename(folder);
  return findFile(dir, name) ?? path.join(dir, `${newFileNameFor(name)}.ts`);
}

/** The file for a whole main tab, such as Sections/voip.ts */
function tabFile(tab: string): string {
  const name = path.basename(tab);
  return findFile(sections, name) ?? path.join(sections, `${newFileNameFor(name)}.ts`);
}

/** Work out which file should import this one, on the way up to index.tsx */
export function parentFor(file: string): string {
  const off = switchedOffIn(file);
  if (off) return off;

  const isTopicFile = file.startsWith(fullRoutes + path.sep);
  const folder = path.relative(isTopicFile ? fullRoutes : modularized, path.dirname(file));
  if (tabs.includes(folder)) return tabFile(folder);

  // The usual place is a file named after the folder: Basics/Triage.tsx -> Basics.ts
  const beside = path.join(modularized, folder);
  const usual = findFile(path.dirname(beside), path.basename(beside));
  if (usual) return usual;
  if (isTopicFile || switchedOffIn(`${beside}.ts`)) return `${beside}.ts`;

  const isLevel = /^(basics|advanced)$/i.test(baseName(file));
  const isTopic = tabs.includes(path.dirname(folder));
  return isLevel || isTopic ? topicFile(folder) : `${beside}.ts`;
}