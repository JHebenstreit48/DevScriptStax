import type { Subpage } from '@/types/navigation';

const IDE: Subpage = {
  name: 'IDE',
  subpages: [
    {
      name: 'VS Code (gopls)',
      path: '/go/tools/ide/vscode-gopls',
    },
    {
      name: 'GoLand',
      path: '/go/tools/ide/goland',
    },
  ],
};

export default IDE;
