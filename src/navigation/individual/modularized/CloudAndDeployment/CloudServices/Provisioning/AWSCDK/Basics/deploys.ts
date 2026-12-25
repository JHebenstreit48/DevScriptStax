import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Synthesize & Diff',
      path: '/aws-cdk/basics/deploys/synthesize-diff',
    },
    {
      name: 'Deploy & Destroy',
      path: '/aws-cdk/basics/deploys/deploy-destroy',
    },
  ],
};

export default Deploys;
