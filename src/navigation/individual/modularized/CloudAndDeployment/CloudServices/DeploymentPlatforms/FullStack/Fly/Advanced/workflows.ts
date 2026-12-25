import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'Blue-Green Deploys',
      path: '/fly/advanced/workflows/blue-green-deploys',
    },
    {
      name: 'Monorepos',
      path: '/fly/advanced/workflows/monorepos',
    },
  ],
};

export default Workflows;
