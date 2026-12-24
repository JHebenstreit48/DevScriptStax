import type { Subpage } from '@/types/navigation';

const Integration: Subpage = {
  name: 'Integration',
  subpages: [
    {
      name: 'HTTP Handlers',
      path: '/go/testing/integration/http-handlers',
    },
    {
      name: 'DB Tests',
      path: '/go/testing/integration/db-tests',
    },
  ],
};

export default Integration;
