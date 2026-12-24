import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Cold Starts & Premium',
      path: '/azure-functions/advanced/performance/cold-starts-premium',
    },
    {
      name: 'Concurrency & Throughput',
      path: '/azure-functions/advanced/performance/concurrency-throughput',
    },
  ],
};

export default Performance;
