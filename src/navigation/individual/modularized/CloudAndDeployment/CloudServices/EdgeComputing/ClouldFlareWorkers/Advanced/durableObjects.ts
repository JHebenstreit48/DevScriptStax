import type { Subpage } from '@/types/navigation';

const DurableObjects: Subpage = {
  name: 'Durable Objects',
  subpages: [
    {
      name: 'Patterns',
      path: '/cloudflare-workers/advanced/durable-objects/patterns',
    },
    {
      name: 'Alarms & Coordination',
      path: '/cloudflare-workers/advanced/durable-objects/alarms-coordination',
    },
  ],
};

export default DurableObjects;
