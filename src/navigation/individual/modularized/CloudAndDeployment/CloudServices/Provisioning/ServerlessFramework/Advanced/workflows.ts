import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'CI/CD',
      path: '/serverless-framework/advanced/workflows/ci-cd',
    },
    {
      name: 'Monorepos',
      path: '/serverless-framework/advanced/workflows/monorepos',
    },
  ],
};

export default Workflows;
