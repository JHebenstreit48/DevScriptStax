import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance & Memory',
  subpages: [
    {
      name: 'Memory Mgmt',
      path: '/go/advanced/performance/memory',
    },
    {
      name: 'Optimization',
      path: '/go/advanced/performance/optimization',
    },
  ],
};

export default Performance;
