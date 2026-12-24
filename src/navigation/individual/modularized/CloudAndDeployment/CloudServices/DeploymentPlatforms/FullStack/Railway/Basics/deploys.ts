import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Buildpacks & Nixpacks',
      path: '/railway/basics/deploys/buildpacks-nixpacks',
    },
    {
      name: 'Previews & Branches',
      path: '/railway/basics/deploys/previews-branches',
    },
  ],
};

export default Deploys;
