import path from 'node:path';

import { config } from '@/scripts/shared/config';
import { readRouteFile } from '@/scripts/shared/index/routeFile';
import { routesRoot } from '@/scripts/shared/index/routeIndex';
import { findExisting } from '@/scripts/pages/pageFolders';

export const modularized = path.join(routesRoot, 'individual', 'modularized');
export const topicRoutes = path.join(routesRoot, config.folders.topicRoutes);
export const tabRoutes = path.join(routesRoot, config.folders.tabRoutes);

export const tabs = Object.values(config.sectionNameMap).map((tab) => path.normalize(tab));

export const isInside = (file: string, root: string) => file.startsWith(root + path.sep);

/** "WebServers" -> "webServers", "AWSLambda" -> "awsLambda", "MERN" -> "mern" */
export const camelName = (name: string) =>
  name.replace(/^([A-Z]+(?![a-z])|[A-Z])/, (start) => start.toLowerCase());

/** Find a file with this name, whatever its capitals and ending are */
export function findFile(dir: string, name: string): string | undefined {
  const match = findExisting(dir, [name], '.ts') ?? findExisting(dir, [name], '.tsx');
  return match && path.join(dir, match);
}

/** The file for a whole main tab, such as Sections/voip.ts */
export function tabFile(tab: string): string {
  const name = path.basename(tab);
  return findFile(tabRoutes, name) ?? path.join(tabRoutes, `${camelName(name)}.ts`);
}

/** A tab's topics can be in a folder with another name, so look at what the tab file imports */
function topicFolderOf(tab: string): string {
  if (findExisting(topicRoutes, [tab])) return tab;

  const file = findFile(tabRoutes, path.basename(tab));
  const topic = file && readRouteFile(file).imports.find((f) => isInside(f, topicRoutes));
  return topic ? path.relative(topicRoutes, topic).split(path.sep)[0] : tab;
}

const topicFolders = new Map(tabs.map((tab) => [tab, topicFolderOf(tab)]));

/** Swap the start of a path if it matches */
const swapStart = (folder: string, from: string, to: string) =>
  folder === from || isInside(folder, from) ? to + folder.slice(from.length) : folder;

/** Where the topic files for a folder are */
export function inTopicRoutes(folder: string): string {
  const [tab, name] = [...topicFolders].find(([t]) => folder === t || isInside(folder, t)) ?? ['', ''];
  return path.join(topicRoutes, tab ? swapStart(folder, tab, name) : folder);
}

/** The folder a route file is in, written the same way for both kinds of files */
export function folderOf(file: string): string {
  if (!isInside(file, topicRoutes)) return path.relative(modularized, path.dirname(file));

  const folder = path.relative(topicRoutes, path.dirname(file));
  return [...topicFolders].reduce((dir, [tab, name]) => swapStart(dir, name, tab), folder);
}