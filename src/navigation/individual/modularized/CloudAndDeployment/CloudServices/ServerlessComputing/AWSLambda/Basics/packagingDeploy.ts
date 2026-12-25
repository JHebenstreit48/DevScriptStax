import type { Subpage } from '@/types/navigation';

const PackagingDeploy: Subpage = {
  name: 'Packaging & Deploy',
  subpages: [
    {
      name: 'Zip & Layers',
      path: '/aws-lambda/basics/packaging-deploy/zip-layers',
    },
    {
      name: 'Container Images',
      path: '/aws-lambda/basics/packaging-deploy/container-images',
    },
  ],
};

export default PackagingDeploy;
