import type { Subpage } from '@/types/navigation';

const InteropPerf: Subpage = {
  name: 'Interop & Perf',
  subpages: [
    {
      name: 'FFI (C/C++)',
      path: '/languages/rust/advanced/interop-perf/ffi',
    },
    {
      name: 'Profiling & Optimizing',
      path: '/languages/rust/advanced/interop-perf/profiling-optimizing',
    },
  ],
};

export default InteropPerf;
