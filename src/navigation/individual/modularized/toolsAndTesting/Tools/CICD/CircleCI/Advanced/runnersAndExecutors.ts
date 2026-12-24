import type { Subpage } from '@/types/navigation';

const RunnersAndExecutors: Subpage = {
  name: 'Runners & Executors',
  subpages: [
    {
      name: 'Executors (Docker/Machine)',
      path: '/ci-cd/circle-ci/advanced/runners-and-executors/executors',
    },
    {
      name: 'Self-Hosted Runners',
      path: '/ci-cd/circle-ci/advanced/runners-and-executors/runners',
    },
  ],
};

export default RunnersAndExecutors;
