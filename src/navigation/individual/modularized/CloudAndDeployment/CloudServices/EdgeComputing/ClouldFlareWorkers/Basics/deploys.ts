import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Dev & Preview',
      path: '/cloudflare-workers/basics/deploys/dev-preview',
    },
    {
      name: 'Production Deploys',
      path: '/cloudflare-workers/basics/deploys/production-deploys',
    },
  ],
};

export default Deploys;
