import type { Subpage } from '@/types/navigation';

const PerfTooling: Subpage = {
  name: 'Perf & Tooling',
  subpages: [
    {
      name: 'Profiling',
      path: '/languages/ruby/advanced/perf-tooling/profiling',
    },
    {
      name: 'GC & Memory',
      path: '/languages/ruby/advanced/perf-tooling/gc-memory',
    },
  ],
};

export default PerfTooling;
