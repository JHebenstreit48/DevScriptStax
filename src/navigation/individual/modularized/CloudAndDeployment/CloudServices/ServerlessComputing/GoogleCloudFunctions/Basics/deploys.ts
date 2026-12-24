import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Source & Build',
      path: '/google-cloud-functions/basics/deploys/source-build',
    },
    {
      name: 'Regions & Scaling',
      path: '/google-cloud-functions/basics/deploys/regions-scaling',
    },
  ],
};

export default Deploys;
