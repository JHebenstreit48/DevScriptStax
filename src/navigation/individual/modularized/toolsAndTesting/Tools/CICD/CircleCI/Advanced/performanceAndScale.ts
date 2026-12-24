import type { Subpage } from '@/types/navigation';

const PerformanceAndScale: Subpage = {
  name: 'Performance & Scale',
  subpages: [
    {
      name: 'Caching & Performance Tuning',
      path: '/ci-cd/circle-ci/advanced/performance-and-scale/caching',
    },
    {
      name: 'Parallelism & Test Splitting',
      path: '/ci-cd/circle-ci/advanced/performance-and-scale/parallelism',
    },
    {
      name: 'Optimizing CI/CD Workflows',
      path: '/ci-cd/circle-ci/advanced/performance-and-scale/optimization',
    },
  ],
};

export default PerformanceAndScale;
