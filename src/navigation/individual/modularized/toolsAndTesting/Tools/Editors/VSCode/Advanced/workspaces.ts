import type { Subpage } from '@/types/navigation';

const Workspaces: Subpage = {
  name: 'Workspaces',
  subpages: [
    {
      name: 'Multi-root',
      path: '/tools/vscode/advanced/workspaces/multi-root',
    },
    {
      name: 'Profiles',
      path: '/tools/vscode/advanced/workspaces/profiles',
    },
    {
      name: 'Settings Sync',
      path: '/tools/vscode/advanced/workspaces/settings-sync',
    },
  ],
};

export default Workspaces;
