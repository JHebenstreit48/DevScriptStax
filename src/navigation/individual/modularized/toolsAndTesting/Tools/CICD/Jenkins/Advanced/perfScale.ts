import type { Subpage } from '@/types/navigation';

const PerfScale: Subpage = {
  name: 'Performance & Scale',
  subpages: [
    {
      name: 'Performance Optimization',
      path: '/ci-cd/jenkins/advanced/perf-scale/performance',
    },
    {
      name: 'Caching & Artifacts',
      path: '/ci-cd/jenkins/advanced/perf-scale/caching-artifacts',
    },
  ],
};

export default PerfScale;
