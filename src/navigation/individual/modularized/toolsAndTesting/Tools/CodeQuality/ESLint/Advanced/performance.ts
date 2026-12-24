import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Performance Tuning',
      path: '/eslint/advanced/performance/performance-tuning',
    },
    {
      name: 'Caching Strategies',
      path: '/eslint/advanced/performance/caching-strategies',
    },
  ],
};

export default Performance;
