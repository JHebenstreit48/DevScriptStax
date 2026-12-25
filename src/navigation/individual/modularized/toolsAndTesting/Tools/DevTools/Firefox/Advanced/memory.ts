import type { Subpage } from '@/types/navigation';

const Memory: Subpage = {
  name: 'Memory',
  subpages: [
    {
      name: 'Heap Snapshots',
      path: '/firefox-devtools/advanced/memory/heap-snapshots',
    },
    {
      name: 'Allocation Tracking',
      path: '/firefox-devtools/advanced/memory/allocation-tracking',
    },
  ],
};

export default Memory;
