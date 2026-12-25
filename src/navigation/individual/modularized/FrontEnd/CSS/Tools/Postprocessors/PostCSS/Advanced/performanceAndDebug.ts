import type { Subpage } from '@/types/navigation';

const PerformanceAndDebug: Subpage = {
  name: 'Performance & Debug',
  subpages: [
    {
      name: 'Source Maps & Diagnostics',
      path: '/css/tools/postprocessors/postcss/advanced/performance-and-debug/source-maps-and-diagnostics',
    },
    {
      name: 'Caching & Parallel',
      path: '/css/tools/postprocessors/postcss/advanced/performance-and-debug/caching-and-parallel',
    },
  ],
};

export default PerformanceAndDebug;
