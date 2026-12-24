import type { Subpage } from '@/types/navigation';

const Editing: Subpage = {
  name: 'Editing',
  subpages: [
    {
      name: 'Command Palette',
      path: '/tools/vscode/basics/editing/command-palette',
    },
    {
      name: 'Search & Replace',
      path: '/tools/vscode/basics/editing/search-replace',
    },
    {
      name: 'Multi-cursor',
      path: '/tools/vscode/basics/editing/multi-cursor',
    },
  ],
};

export default Editing;
