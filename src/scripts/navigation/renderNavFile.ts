import type { Subpage } from '@/types/navigation';

export type NavImport = { name: string; importPath: string };
export type NavItem = { importName: string } | { link: Subpage };

const quote = (text: string) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

function renderItem(item: NavItem): string[] {
  if ('importName' in item) return [`    ${item.importName},`];

  const { name, path, filePath } = item.link;
  return [
    '    {',
    `      name: ${quote(name)},`,
    ...(path ? [`      path: ${quote(path)},`] : []),
    ...(filePath ? [`      filePath: ${quote(filePath)},`] : []),
    '    },',
  ];
}

/** Write a menu file in the same style as the hand-made ones */
export function renderNavFile(args: {
  constName: string;
  menuName: string;
  imports: NavImport[];
  items: NavItem[];
}): string {
  const { constName, menuName, imports, items } = args;

  return [
    `import type { Subpage } from '@/types/navigation';`,
    '',
    ...imports.map((i) => `import ${i.name} from '${i.importPath}';`),
    ...(imports.length ? [''] : []),
    `const ${constName}: Subpage = {`,
    `  name: ${quote(menuName)},`,
    '  subpages: [',
    ...items.flatMap(renderItem),
    '  ],',
    '};',
    '',
    `export default ${constName};`,
    '',
  ].join('\n');
}