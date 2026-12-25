import type { Subpage } from '@/types/navigation';

const MultiEnv: Subpage = {
  name: 'Multi-Env',
  subpages: [
    {
      name: 'Accounts & Regions',
      path: '/aws-cdk/advanced/multi-env/accounts-regions',
    },
    {
      name: 'Parameters & Context',
      path: '/aws-cdk/advanced/multi-env/parameters-context',
    },
  ],
};

export default MultiEnv;
