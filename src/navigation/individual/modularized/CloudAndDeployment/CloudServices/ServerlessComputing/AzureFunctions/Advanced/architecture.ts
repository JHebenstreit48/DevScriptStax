import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'Durable Functions',
      path: '/azure-functions/advanced/architecture/durable-functions',
    },
    {
      name: 'Retries & Poison Queues',
      path: '/azure-functions/advanced/architecture/retries-poison-queues',
    },
  ],
};

export default Architecture;
