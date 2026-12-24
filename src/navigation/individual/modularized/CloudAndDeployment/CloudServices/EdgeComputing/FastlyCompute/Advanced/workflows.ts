import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'CI/CD',
      path: '/fastly-compute/advanced/workflows/ci-cd',
    },
    {
      name: 'Canary & A/B',
      path: '/fastly-compute/advanced/workflows/canary-ab',
    },
  ],
};

export default Workflows;
