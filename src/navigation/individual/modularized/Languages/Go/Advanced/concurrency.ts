import type { Subpage } from '@/types/navigation';

const Concurrency: Subpage = {
  name: 'Concurrency+',
  subpages: [
    {
      name: 'Context & Cancel',
      path: '/go/advanced/concurrency/context-cancel',
    },
    {
      name: 'Worker Pools',
      path: '/go/advanced/concurrency/worker-pools',
    },
  ],
};

export default Concurrency;
