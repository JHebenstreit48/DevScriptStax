import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Routes & Zones',
      path: '/cloudflare-workers/basics/routing/routes-zones',
    },
    {
      name: 'Custom Domains',
      path: '/cloudflare-workers/basics/routing/custom-domains',
    },
  ],
};

export default Routing;
