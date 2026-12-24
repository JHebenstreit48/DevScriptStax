import type { Subpage } from '@/types/navigation';

const DataBindings: Subpage = {
  name: 'Data & Bindings',
  subpages: [
    {
      name: 'KV Basics',
      path: '/cloudflare-workers/basics/data-bindings/kv-basics',
    },
    {
      name: 'Durable Objects',
      path: '/cloudflare-workers/basics/data-bindings/durable-objects',
    },
  ],
};

export default DataBindings;
