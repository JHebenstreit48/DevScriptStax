import type { Subpage } from '@/types/navigation';

const Scopes: Subpage = {
  name: 'Scopes',
  subpages: [
    {
      name: 'Build vs Runtime',
      path: '/environment/basics/scopes/build-vs-runtime',
    },
    {
      name: 'Client vs Server',
      path: '/environment/basics/scopes/client-vs-server',
    },
  ],
};

export default Scopes;
