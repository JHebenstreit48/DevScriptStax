import type { Subpage } from '@/types/navigation';

const Workspaces: Subpage = {
  name: 'Workspaces',
  subpages: [
    {
      name: 'Workspace Config',
      path: '/tools/package-management/pnpm/advanced/workspaces/config',
    },
    {
      name: 'Filtering & Recursive',
      path: '/tools/package-management/pnpm/advanced/workspaces/filtering-recursive',
    },
  ],
};

export default Workspaces;
