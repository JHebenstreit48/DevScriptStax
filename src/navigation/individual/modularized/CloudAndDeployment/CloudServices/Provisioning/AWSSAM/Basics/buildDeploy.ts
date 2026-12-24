import type { Subpage } from '@/types/navigation';

const BuildDeploy: Subpage = {
  name: 'Build & Deploy',
  subpages: [
    {
      name: 'Build & Package',
      path: '/aws-sam/basics/build-deploy/build-package',
    },
    {
      name: 'Deploy & Stacks',
      path: '/aws-sam/basics/build-deploy/deploy-stacks',
    },
  ],
};

export default BuildDeploy;
