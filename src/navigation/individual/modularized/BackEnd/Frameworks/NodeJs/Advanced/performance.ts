import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'perf_hooks & Benchmarks',
      path: '/frameworks/nodejs/advanced/performance/perf-hooks-benchmarks',
    },
    {
      name: 'CPU & Heap Profiling',
      path: '/frameworks/nodejs/advanced/performance/cpu-heap-profiling',
    },
  ],
};

export default Performance;
