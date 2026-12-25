import type { Subpage } from '@/types/navigation';

const Benchmarks: Subpage = {
  name: 'Benchmarks',
  subpages: [
    {
      name: 'testing.B',
      path: '/go/testing/benchmarks/testing-b',
    },
    {
      name: 'pprof',
      path: '/go/testing/benchmarks/pprof',
    },
  ],
};

export default Benchmarks;
