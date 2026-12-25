import type { Subpage } from '@/types/navigation';

const Network: Subpage = {
  name: 'Network',
  subpages: [
    {
      name: 'Requests & Throttling',
      path: '/safari-web-inspector/basics/network/requests-and-throttling',
    },
    {
      name: 'Caching & Storage',
      path: '/safari-web-inspector/basics/network/caching-and-storage',
    },
  ],
};

export default Network;
