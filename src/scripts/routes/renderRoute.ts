import { readText } from '@/scripts/shared/utils/fs';

export type NewRoute = { urlPath: string; importPath: string; pageName: string };

const lazyLine = (name: string, importPath: string) =>
  `const ${name} = lazy(() => import('${importPath}'));`;

const entry = (name: string, urlPath: string, pad = '  ') =>
  `${pad}{\n${pad}${pad}path: '${urlPath}',\n${pad}${pad}element: <${name} />,\n${pad}},`;

/** Read the component's name from its page file */
export function pageNameIn(pageFile: string, fallback: string): string {
  return readText(pageFile).match(/export default (\w+)/)?.[1] ?? fallback;
}

/** Write a new route file in the same style as the hand-made ones */
export function renderRouteFile(group: string, routes: NewRoute[]): string {
  const names = routes.map((r) => freeName(r.pageName, group, `const ${group}:`));

  return `import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

${routes.map((r, i) => lazyLine(names[i], r.importPath)).join('\n')}

const ${group}: RouteObject[] = [
${routes.map((r, i) => entry(names[i], r.urlPath)).join('\n')}
];

export default ${group};
`;
}

/** Two pages in one file cannot share a name, so add the group's name if it is taken */
function freeName(name: string, group: string, text: string): string {
  const taken = new RegExp(`\\bconst ${name}\\b`).test(text);
  return taken ? `${group}${name}Page` : name;
}

/** Add one route to a file that already has some, without changing the others */
export function addRoute(text: string, route: NewRoute, group: string): string {
  const name = freeName(route.pageName, group, text);

  // Put the page with the other pages, just above the list of routes
  const list = text.search(/const \w+: RouteObject\[\] = \[/);
  const top = text.slice(0, list).trimEnd();
  let rest = text.slice(list);

  // The address may already be there, just without a page
  const noPage = new RegExp(`^([ \\t]*)path:\\s*(['"])${route.urlPath}\\2,?(?=\\s*\\})`, 'm');

  if (noPage.test(rest)) {
    rest = rest.replace(noPage, `$1path: '${route.urlPath}',\n$1element: <${name} />,`);
  } else {
    const pad = rest.match(/^([ \t]+)\{/m)?.[1] ?? '  ';
    const comma = /= \[\s*\];/.test(rest) ? '' : ',';
    rest = rest.replace(/,?\s*\];/, `${comma}\n${entry(name, route.urlPath, pad)}\n];`);
  }

  return `${top}\n${lazyLine(name, route.importPath)}\n\n${rest}`;
}