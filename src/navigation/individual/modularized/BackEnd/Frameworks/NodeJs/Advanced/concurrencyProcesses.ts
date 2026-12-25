import type { Subpage } from '@/types/navigation';

const ConcurrencyProcesses: Subpage = {
  name: 'Concurrency & Processes',
  subpages: [
    {
      name: 'Worker Threads',
      path: '/frameworks/nodejs/advanced/concurrency-processes/worker-threads',
    },
    {
      name: 'child_process & spawn',
      path: '/frameworks/nodejs/advanced/concurrency-processes/child-process-spawn',
    },
  ],
};

export default ConcurrencyProcesses;
