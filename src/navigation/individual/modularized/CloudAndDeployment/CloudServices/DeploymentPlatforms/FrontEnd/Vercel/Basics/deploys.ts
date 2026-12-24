import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Previews & Branches',
      path: '/vercel/basics/deploys/previews-branches',
    },
    {
      name: 'Rollbacks & Aliases',
      path: '/vercel/basics/deploys/rollbacks-aliases',
    },
  ],
};

export default Deploys;
