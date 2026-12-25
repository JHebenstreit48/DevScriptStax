import type { Subpage } from '@/types/navigation';

const Pipelines: Subpage = {
  name: 'Pipelines',
  subpages: [
    {
      name: 'CI/CD Pipelines',
      path: '/aws-sam/advanced/pipelines/ci-cd-pipelines',
    },
    {
      name: 'Multi-Account',
      path: '/aws-sam/advanced/pipelines/multi-account',
    },
  ],
};

export default Pipelines;
