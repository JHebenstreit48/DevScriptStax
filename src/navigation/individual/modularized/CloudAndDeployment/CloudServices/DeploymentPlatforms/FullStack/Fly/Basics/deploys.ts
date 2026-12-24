import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Docker & Nixpacks',
      path: '/fly/basics/deploys/docker-nixpacks',
    },
    {
      name: 'Scaling Basics',
      path: '/fly/basics/deploys/scaling-basics',
    },
  ],
};

export default Deploys;
