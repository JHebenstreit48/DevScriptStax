import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Cold Starts',
      path: '/aws-lambda/advanced/performance/cold-starts',
    },
    {
      name: 'Concurrency',
      path: '/aws-lambda/advanced/performance/concurrency',
    },
  ],
};

export default Performance;
