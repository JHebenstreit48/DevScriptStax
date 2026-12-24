import type { Subpage } from '@/types/navigation';

const Network: Subpage = {
  name: 'Network',
  subpages: [
    {
      name: 'Requests & Throttling',
      path: '/chrome-devtools/basics/network/requests-and-throttling',
    },
    {
      name: 'Caching & Storage',
      path: '/chrome-devtools/basics/network/caching-and-storage',
    },
  ],
};

export default Network;
