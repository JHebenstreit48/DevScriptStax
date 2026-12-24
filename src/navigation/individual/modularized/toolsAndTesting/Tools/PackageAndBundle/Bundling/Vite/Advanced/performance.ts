import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Caching & OptimizeDeps',
      path: '/vite/advanced/performance/caching-and-optimizedeps',
    },
    {
      name: 'Dependency Pre-Bundle',
      path: '/vite/advanced/performance/dependency-pre-bundle',
    },
  ],
};

export default Performance;
