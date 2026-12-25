import type { Subpage } from '@/types/navigation';

const CIMonorepos: Subpage = {
  name: 'CI & Monorepos',
  subpages: [
    {
      name: 'Pipelines',
      path: '/tslint/advanced/ci-monorepos/pipelines',
    },
    {
      name: 'Workspaces',
      path: '/tslint/advanced/ci-monorepos/workspaces',
    },
  ],
};

export default CIMonorepos;
