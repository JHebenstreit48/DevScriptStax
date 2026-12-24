import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Backends & Hosts',
      path: '/fastly-compute/basics/routing/backends-hosts',
    },
    {
      name: 'Edge Dictionaries',
      path: '/fastly-compute/basics/routing/edge-dictionaries',
    },
  ],
};

export default Routing;
