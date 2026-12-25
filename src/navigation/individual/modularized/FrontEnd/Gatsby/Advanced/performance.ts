import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Performance Optimization',
      path: '/gatsby/advanced/performance/performance-optimization',
    },
    {
      name: 'Caching & Incremental Builds',
      path: '/gatsby/advanced/performance/caching-and-incremental-builds',
    },
  ],
};

export default Performance;
