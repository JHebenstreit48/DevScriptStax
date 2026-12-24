import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Cold Starts & CPU/Memory',
      path: '/google-cloud-functions/advanced/performance/cold-starts-cpu-memory',
    },
    {
      name: 'Min Instances',
      path: '/google-cloud-functions/advanced/performance/min-instances',
    },
  ],
};

export default Performance;
