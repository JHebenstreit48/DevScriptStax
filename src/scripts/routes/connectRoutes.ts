import fs from 'node:fs';
import path from 'node:path';

import { exists, readText, writeText } from '@/scripts/shared/utils/fs';
import { componentNameFor } from '@/scripts/shared/utils/naming';
import { connectedFiles } from '@/scripts/shared/index/routeIndex';
import { readRouteFile } from '@/scripts/shared/index/routeFile';
import { relRoute } from '@/scripts/shared/index/routeChain';
import { makeParentFinder } from '@/scripts/routes/routeParent';
import * as combiner from '@/scripts/routes/combiner';

export type Connection = {
  file: string;
  name: string;
  isNew: boolean;
  text: string;
  children: Array<{ file: string; switchedOn: boolean }>;
};

/** Plan the imports that link each route file up to index.tsx */
export function planConnections(routeFiles: string[]): Connection[] {
  const done = connectedFiles();
  const changes = new Map<string, Connection>();
  const parentFor = makeParentFinder();

  const open = (file: string, name: string): Connection => {
    const old = exists(file) ? readText(file) : '';
    const text = old.trim() ? old : combiner.renderCombiner(name);
    const change = changes.get(file) ?? { file, name, isNew: !old.trim(), text, children: [] };
    changes.set(file, change);
    return change;
  };

  const connect = (file: string) => {
    if (done.has(file)) return;
    done.add(file);

    const parent = parentFor(file);
    if (!parent) throw new Error(`Add this to routes/index.tsx by hand first: ${relRoute(file)}`);

    const isImported = exists(parent) && readRouteFile(parent).imports.includes(file);

    if (!isImported) {
      // A new file is named after the folder it combines, such as "CCNP"
      const folder = path.basename(path.dirname(file));
      const change = open(parent, componentNameFor(folder));
      const off = combiner.switchedOffName(change.text, file);
      const name = changes.get(file)?.name ?? componentNameFor(combiner.baseName(file));

      change.text = off
        ? combiner.switchOn(change.text, off)
        : combiner.addToCombiner(change.text, name, file);
      change.children.push({ file, switchedOn: !!off });
    }

    connect(parent);
  };

  routeFiles.forEach(connect);
  return [...changes.values()];
}

/** Save the changes. Undoes everything if a route file is still not connected. */
export function applyConnections(changes: Connection[], routeFiles: string[]) {
  const before = new Map(changes.map((c) => [c.file, exists(c.file) ? readText(c.file) : null]));
  for (const { file, text } of changes) writeText(file, text);

  const connected = connectedFiles();
  const broken = routeFiles.filter((f) => !connected.has(f));
  if (!broken.length) return;

  for (const [file, text] of before) {
    if (text === null) fs.unlinkSync(file);
    else writeText(file, text);
  }
  throw new Error(`Connections were undone. Still not connected:\n${broken.map(relRoute).join('\n')}`);
}