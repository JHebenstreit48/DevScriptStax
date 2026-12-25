import type { Subpage } from '@/types/navigation';

const Mocking: Subpage = {
  name: 'Mocking',
  subpages: [
    {
      name: 'Mock Server',
      path: '/tools/api/insomnia/advanced/mocking/mock-server',
    },
    {
      name: 'Route Variants',
      path: '/tools/api/insomnia/advanced/mocking/route-variants',
    },
  ],
};

export default Mocking;
