import type { Subpage } from '@/types/navigation';

const Mocking: Subpage = {
  name: 'Mocking',
  subpages: [
    {
      name: 'Mock Servers',
      path: '/tools/api/postman/advanced/mocking/mock-servers',
    },
    {
      name: 'Simulated APIs',
      path: '/tools/api/postman/advanced/mocking/simulated-apis',
    },
  ],
};

export default Mocking;
