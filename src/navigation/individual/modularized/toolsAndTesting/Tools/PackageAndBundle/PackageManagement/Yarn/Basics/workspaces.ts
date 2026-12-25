import type { Subpage } from '@/types/navigation';

const Workspaces: Subpage = {
  name: 'Workspaces (Basics)',
  subpages: [
    {
      name: 'Intro to Workspaces',
      path: '/tools/package-management/yarn/basics/workspaces/intro',
    },
    {
      name: 'Monorepo Setup',
      path: '/tools/package-management/yarn/basics/workspaces/monorepo-setup',
    },
  ],
};

export default Workspaces;
