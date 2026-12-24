import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Caching Strategies',
      path: '/cloudflare-workers/advanced/performance/caching-strategies',
    },
    {
      name: 'CPU Time & Optimization',
      path: '/cloudflare-workers/advanced/performance/cpu-optimization',
    },
  ],
};

export default Performance;
