import type { Subpage } from '@/types/navigation';

const Pipelines: Subpage = {
  name: 'Pipelines',
  subpages: [
    {
      name: 'Creating CI/CD Pipelines',
      path: '/ci-cd/circle-ci/basics/pipelines/pipelines',
    },
    {
      name: 'Running Tests in CircleCI',
      path: '/ci-cd/circle-ci/basics/pipelines/testing',
    },
    {
      name: 'Building & Deploying Applications',
      path: '/ci-cd/circle-ci/basics/pipelines/deployment',
    },
  ],
};

export default Pipelines;
