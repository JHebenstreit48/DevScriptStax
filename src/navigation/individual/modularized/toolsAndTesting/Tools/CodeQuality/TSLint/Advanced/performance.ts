import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Large Projects',
      path: '/tslint/advanced/performance/large-projects',
    },
    {
      name: 'Caching & Speed',
      path: '/tslint/advanced/performance/caching-speed',
    },
  ],
};

export default Performance;
