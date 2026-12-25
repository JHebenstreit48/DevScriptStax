import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Bundles & Activation',
      path: '/akamai-edgeworkers/basics/deploys/bundles-activation',
    },
    {
      name: 'Sandbox & Staging',
      path: '/akamai-edgeworkers/basics/deploys/sandbox-staging',
    },
  ],
};

export default Deploys;
