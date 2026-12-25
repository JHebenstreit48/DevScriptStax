import type { Subpage } from '@/types/navigation';

const Remote: Subpage = {
  name: 'Remote & Containers',
  subpages: [
    {
      name: 'Remote SSH',
      path: '/tools/vscode/advanced/remote/remote-ssh',
    },
    {
      name: 'Dev Containers',
      path: '/tools/vscode/advanced/remote/dev-containers',
    },
    {
      name: 'WSL',
      path: '/tools/vscode/advanced/remote/wsl',
    },
  ],
};

export default Remote;
