import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'DevTools',
      path: '/dart/advanced/perf/devtools',
    },
    {
      name: 'Memory & GC',
      path: '/dart/advanced/perf/memory-gc',
    },
  ],
};

export default Performance;
