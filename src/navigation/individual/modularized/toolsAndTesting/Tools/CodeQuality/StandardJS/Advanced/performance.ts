import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Large Repos',
      path: '/standardjs/advanced/performance/large-repos',
    },
    {
      name: 'Caching & Speed',
      path: '/standardjs/advanced/performance/caching-speed',
    },
  ],
};

export default Performance;
