import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'Deploy Triggers',
      path: '/railway/advanced/workflows/deploy-triggers',
    },
    {
      name: 'Monorepos',
      path: '/railway/advanced/workflows/monorepos',
    },
  ],
};

export default Workflows;
