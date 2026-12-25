import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Cold Starts & Min Instances',
      path: '/firebase-functions/advanced/performance/cold-starts-min-instances',
    },
    {
      name: 'Concurrency & Timeouts',
      path: '/firebase-functions/advanced/performance/concurrency-timeouts',
    },
  ],
};

export default Performance;
