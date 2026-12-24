import type { Subpage } from '@/types/navigation';

const PerformanceAndParallel: Subpage = {
  name: 'Performance & Parallel',
  subpages: [
    {
      name: 'Parallel (xdist)',
      path: '/pytest/advanced/performance-and-parallel/parallel-xdist',
    },
    {
      name: 'Caching & Reruns',
      path: '/pytest/advanced/performance-and-parallel/caching-and-reruns',
    },
  ],
};

export default PerformanceAndParallel;
