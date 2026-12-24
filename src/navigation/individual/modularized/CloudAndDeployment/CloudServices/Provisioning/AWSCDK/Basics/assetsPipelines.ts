import type { Subpage } from '@/types/navigation';

const AssetsPipelines: Subpage = {
  name: 'Assets & Pipelines',
  subpages: [
    {
      name: 'Assets & Bundling',
      path: '/aws-cdk/basics/assets-pipelines/assets-bundling',
    },
    {
      name: 'CI/CD Pipelines',
      path: '/aws-cdk/basics/assets-pipelines/ci-cd-pipelines',
    },
  ],
};

export default AssetsPipelines;
