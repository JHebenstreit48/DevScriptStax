import fs from 'node:fs';
import path from 'node:path';

export type RouteLink = { urlPath: string; pageFile: string | null };
export type RouteFile = { imports: string[]; links: RouteLink[] };

const src = path.join(process.cwd(), 'src');

// Longest prefixes first, so "@routes/" is checked before "@/"
const ALIASES: Array<[string, string]> = [
  ['@routes/', path.join(src, 'routes')],
  ['@pages/', path.join(src, 'pages')],
  ['@/', src],
];

/** Turn an import path into a real file path, or null if it does not exist */
export function resolveImport(importPath: string): string | null {
  const alias = ALIASES.find(([prefix]) => importPath.startsWith(prefix));
  if (!alias) return null;

  const base = path.join(alias[1], importPath.slice(alias[0].length));
  const options = [`${base}.tsx`, `${base}.ts`, base];
  return options.find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) ?? null;
}

/** React Router treats "a/b" and "/a/b/" the same here, so store one form */
const cleanUrl = (url: string) => `/${url.replace(/^\/+|\/+$/g, '')}`;

function withoutComments(text: string): string {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}

/** Read one route file: what it imports, and which URL opens which page */
export function readRouteFile(file: string): RouteFile {
  const text = withoutComments(fs.readFileSync(file, 'utf8'));
  const pageByName = new Map<string, string>();

  const lazyRe = /const\s+(\w+)\s*=\s*lazy\(\s*\(\)\s*=>\s*import\(\s*['"]([^'"]+)['"]/g;
  for (const m of text.matchAll(lazyRe)) pageByName.set(m[1], m[2]);

  const imports: string[] = [];
  for (const m of text.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/g)) {
    const found = resolveImport(m[2]);
    if (found) imports.push(found);
  }

  const links: RouteLink[] = [];
  const linkRe = /path:\s*['"]([^'"]+)['"]\s*,\s*element:\s*\(?\s*<(\w+)/g;
  for (const m of text.matchAll(linkRe)) {
    const page = pageByName.get(m[2]);
    links.push({ urlPath: cleanUrl(m[1]), pageFile: page ? resolveImport(page) : null });
  }

  return { imports, links };
}