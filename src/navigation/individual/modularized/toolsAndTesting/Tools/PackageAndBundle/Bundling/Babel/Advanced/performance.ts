import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Cache & Targets',
      path: '/tools/bundling/babel/advanced/perf/cache-targets',
    },
    {
      name: 'Plugin Tuning',
      path: '/tools/bundling/babel/advanced/perf/plugin-tuning',
    },
  ],
};

export default Performance;
