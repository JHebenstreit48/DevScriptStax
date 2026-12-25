import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Package & Deploy',
      path: '/serverless-framework/basics/deploys/package-deploy',
    },
    {
      name: 'Remove & Rollback',
      path: '/serverless-framework/basics/deploys/remove-rollback',
    },
  ],
};

export default Deploys;
