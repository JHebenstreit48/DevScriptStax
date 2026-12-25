import path from 'node:path';

import { componentNameFor } from '@/scripts/shared/utils/naming';
import { relRoute } from '@/scripts/shared/index/routeChain';

export const routeImport = (file: string) => `@/routes/${relRoute(file).replace(/\.tsx?$/, '')}`;

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Find an import of this file that is commented out, and the name it uses */
export function switchedOffName(text: string, file: string): string | null {
  const target = escaped(relRoute(file).replace(/\.tsx?$/, ''));
  const line = new RegExp(`^\\s*//\\s*import\\s+(\\w+)\\s+from\\s+['"]@/?routes/${target}['"]`, 'm');
  return text.match(line)?.[1] ?? null;
}

/** Every route path that is commented out in a file */
export const switchedOffPaths = (text: string): string[] =>
  [...text.matchAll(/^\s*\/\/\s*import\s+\w+\s+from\s+['"]@\/?routes\/([^'"]+)['"]/gm)].map((m) => m[1]);

/** Every "...Name" needs a comma after it once another one follows */
const withCommas = (text: string) => text.replace(/^(\s*\.\.\.\w+)[ \t]*$/gm, '$1,');

/** Uncomment an import and its "...Name" line */
export function switchOn(text: string, name: string): string {
  const importLine = new RegExp(`^(\\s*)//\\s*(import\\s+${name}\\s+from)`, 'm');
  const spreadLine = new RegExp(`^([ \\t]*)//([ \\t]*)\\.\\.\\.${name}\\b`, 'm');
  return withCommas(text.replace(importLine, '$1$2').replace(spreadLine, '    ...' + name));
}

/** Start a new file that combines other route files */
export function renderCombiner(name: string): string {
  return `import { RouteObject } from 'react-router-dom';

const ${name}: RouteObject[] = [
];

export default ${name};
`;
}

/** Import a route file and add it to the end of the list */
export function addToCombiner(text: string, name: string, file: string): string {
  const isTaken = (n: string) => new RegExp(`^\\s*(const|import) ${n}\\b`, 'm').test(text);
  const longName = `${componentNameFor(path.basename(path.dirname(file)))}${name}`;
  const safeName = [name, longName].find((n) => !isTaken(n)) ?? `${longName}Routes`;
  const line = `import ${safeName} from '${routeImport(file)}';`;

  const list = text.search(/const \w+: RouteObject\[\] = \[/);
  const top = text.slice(0, list).trimEnd();
  const pad = text.match(/^([ \t]+)\.\.\./m)?.[1] ?? '  ';
  const rest = withCommas(text.slice(list)).replace(/\s*\];/, `\n${pad}...${safeName},\n];`);

  // The first import gets a blank line above it, the others stay together
  const gap = /from\s+['"]@/.test(top) ? '\n' : '\n\n';
  return `${top}${gap}${line}\n\n${rest}`;
}

/** "Basics.ts" -> "Basics", without the folder or ending */
export const baseName = (file: string) => path.parse(file).name;