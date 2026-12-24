import type { Subpage } from '@/types/navigation';

const BuiltIn: Subpage = {
  name: 'Built-in Tools',
  subpages: [
    {
      name: 'Integrated Terminal',
      path: '/tools/vscode/basics/built-in/terminal',
    },
    {
      name: 'Source Control View',
      path: '/tools/vscode/basics/built-in/source-control',
    },
    {
      name: 'Problems Panel',
      path: '/tools/vscode/basics/built-in/problems',
    },
  ],
};

export default BuiltIn;
