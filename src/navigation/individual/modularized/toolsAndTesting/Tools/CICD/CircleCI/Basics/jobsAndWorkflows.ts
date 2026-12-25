import type { Subpage } from '@/types/navigation';

const JobsAndWorkflows: Subpage = {
  name: 'Jobs & Workflows',
  subpages: [
    {
      name: 'Jobs & Steps',
      path: '/ci-cd/circle-ci/basics/jobs-and-workflows/jobs-steps',
    },
    {
      name: 'Understanding CircleCI Workflows',
      path: '/ci-cd/circle-ci/basics/jobs-and-workflows/workflows',
    },
  ],
};

export default JobsAndWorkflows;
