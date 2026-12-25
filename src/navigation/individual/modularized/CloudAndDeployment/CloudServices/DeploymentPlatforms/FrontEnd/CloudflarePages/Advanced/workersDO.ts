import type { Subpage } from '@/types/navigation';

const WorkersDO: Subpage = {
  name: 'Workers & DO',
  subpages: [
    {
      name: 'Workers Integration',
      path: '/cloudflare-pages/advanced/workers-do/workers-integration',
    },
    {
      name: 'Durable Objects',
      path: '/cloudflare-pages/advanced/workers-do/durable-objects',
    },
  ],
};

export default WorkersDO;
