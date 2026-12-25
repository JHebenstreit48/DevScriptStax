import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Build & Deploy',
      path: '/fastly-compute/basics/deploys/build-deploy',
    },
    {
      name: 'Versions & Activations',
      path: '/fastly-compute/basics/deploys/versions-activations',
    },
  ],
};

export default Deploys;
