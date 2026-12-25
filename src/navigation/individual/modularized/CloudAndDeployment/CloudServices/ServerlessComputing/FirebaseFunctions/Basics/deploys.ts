import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Regions & Min Instances',
      path: '/firebase-functions/basics/deploys/regions-min-instances',
    },
    {
      name: 'Local Emulators',
      path: '/firebase-functions/basics/deploys/local-emulators',
    },
  ],
};

export default Deploys;
