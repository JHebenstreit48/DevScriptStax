import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Caching Strategies',
      path: '/fastly-compute/advanced/performance/caching-strategies',
    },
    {
      name: 'Optimization',
      path: '/fastly-compute/advanced/performance/optimization',
    },
  ],
};

export default Performance;
